import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export type EstadoSolicitud = 
  | 'En Cotización'
  | 'Esperando Aprobación'
  | 'Aprobado'
  | 'Rechazado'
  | 'En Desarrollo'
  | 'Completado'

export type AreaProyecto = 
  | 'Ingeniería'
  | 'Fabricación Metálica'
  | 'Fabricación Goma'
  | 'Pintura'
  | 'Calidad'
  | 'Despacho'

export interface Solicitud {
  id: number
  numero: string
  codigoProyecto: string
  areaProyecto: AreaProyecto
  nombreProyectoIngenieria: string
  nombreIngreso: string
  vendedor: string
  fechaIngreso: string
  fechaEntregaOC: string | null
  cliente: string
  estado: EstadoSolicitud
  monto?: number
  progreso?: number
}

interface SolicitudesState {
  solicitudes: Solicitud[]
  filtros: {
    busqueda: string
    estado: EstadoSolicitud | 'Todos'
    area: AreaProyecto | 'Todas'
    fechaDesde: string | null
    fechaHasta: string | null
    cliente: string | null
    vendedor: string | null
  }
  agregarSolicitud: (solicitud: Omit<Solicitud, 'id' | 'numero' | 'codigoProyecto'>) => void
  actualizarSolicitud: (id: number, solicitud: Partial<Solicitud>) => void
  eliminarSolicitud: (id: number) => void
  setFiltros: (filtros: Partial<SolicitudesState['filtros']>) => void
  getSolicitudesFiltradas: () => Solicitud[]
  getEstadisticas: () => {
    total: number
    enCotizacion: number
    aprobados: number
    rechazados: number
    completados: number
    montoTotal: number
    tasaAprobacion: number
    tiempoPromedioAprobacion: number
  }
}

// Generar datos de ejemplo realistas
const generarDatosEjemplo = (): Solicitud[] => {
  const clientes = [
    'Minera Los Pelambres', 
    'Codelco El Teniente', 
    'Anglo American', 
    'Antofagasta Minerals',
    'BHP Escondida',
    'Minera Candelaria',
    'Sierra Gorda SCM',
    'Compañía Minera Doña Inés de Collahuasi'
  ]
  
  const vendedores = [
    'Carlos Rodríguez',
    'María González',
    'Juan Pérez',
    'Ana Martínez',
    'Pedro Silva'
  ]
  
  const areas: AreaProyecto[] = [
    'Ingeniería',
    'Fabricación Metálica',
    'Fabricación Goma',
    'Pintura',
    'Calidad',
    'Despacho'
  ]
  
  const estados: EstadoSolicitud[] = [
    'En Cotización',
    'Esperando Aprobación',
    'Aprobado',
    'Rechazado',
    'En Desarrollo',
    'Completado'
  ]
  
  const proyectos = [
    'Sistema de Correas Transportadoras',
    'Revestimiento de Molinos SAG',
    'Canaletas de Descarga',
    'Chutes de Transferencia',
    'Sistemas de Alimentación',
    'Protecciones Antiabrasivas',
    'Revestimientos de Tolvas',
    'Sistemas de Impacto'
  ]

  const solicitudes: Solicitud[] = []
  
  for (let i = 1; i <= 50; i++) {
    const fechaIngreso = new Date(2024, Math.floor(Math.random() * 12), Math.floor(Math.random() * 28) + 1)
    const diasAprobacion = Math.floor(Math.random() * 180) + 30 // Entre 30 y 210 días
    const fechaOC = Math.random() > 0.3 ? new Date(fechaIngreso.getTime() + diasAprobacion * 24 * 60 * 60 * 1000) : null
    
    solicitudes.push({
      id: i,
      numero: `SC-2024-${String(i).padStart(4, '0')}`,
      codigoProyecto: `PRY-${String(Math.floor(Math.random() * 9999) + 1000).padStart(4, '0')}`,
      areaProyecto: areas[Math.floor(Math.random() * areas.length)],
      nombreProyectoIngenieria: proyectos[Math.floor(Math.random() * proyectos.length)] + ` - Fase ${Math.floor(Math.random() * 3) + 1}`,
      nombreIngreso: `${proyectos[Math.floor(Math.random() * proyectos.length)]} - ${clientes[Math.floor(Math.random() * clientes.length)].split(' ')[0]}`,
      vendedor: vendedores[Math.floor(Math.random() * vendedores.length)],
      fechaIngreso: fechaIngreso.toISOString().split('T')[0],
      fechaEntregaOC: fechaOC ? fechaOC.toISOString().split('T')[0] : null,
      cliente: clientes[Math.floor(Math.random() * clientes.length)],
      estado: estados[Math.floor(Math.random() * estados.length)],
      monto: Math.floor(Math.random() * 500000) + 50000,
      progreso: Math.floor(Math.random() * 100)
    })
  }
  
  return solicitudes
}

export const useSolicitudesStore = create<SolicitudesState>()(
  persist(
    (set, get) => ({
      solicitudes: generarDatosEjemplo(),
      filtros: {
        busqueda: '',
        estado: 'Todos',
        area: 'Todas',
        fechaDesde: null,
        fechaHasta: null,
        cliente: null,
        vendedor: null
      },
      
      agregarSolicitud: (nuevaSolicitud) => {
        set((state) => {
          const ultimoId = Math.max(...state.solicitudes.map(s => s.id), 0)
          const nuevoNumero = `SC-${new Date().getFullYear()}-${String(ultimoId + 1).padStart(4, '0')}`
          const nuevoCodigo = `PRY-${String(Math.floor(Math.random() * 9999) + 1000).padStart(4, '0')}`
          
          return {
            solicitudes: [
              ...state.solicitudes,
              {
                ...nuevaSolicitud,
                id: ultimoId + 1,
                numero: nuevoNumero,
                codigoProyecto: nuevoCodigo
              }
            ]
          }
        })
      },
      
      actualizarSolicitud: (id, solicitudActualizada) => {
        set((state) => ({
          solicitudes: state.solicitudes.map(s => 
            s.id === id ? { ...s, ...solicitudActualizada } : s
          )
        }))
      },
      
      eliminarSolicitud: (id) => {
        set((state) => ({
          solicitudes: state.solicitudes.filter(s => s.id !== id)
        }))
      },
      
      setFiltros: (nuevosFiltros) => {
        set((state) => ({
          filtros: { ...state.filtros, ...nuevosFiltros }
        }))
      },
      
      getSolicitudesFiltradas: () => {
        const { solicitudes, filtros } = get()
        
        return solicitudes.filter(solicitud => {
          // Filtro por búsqueda
          if (filtros.busqueda && !Object.values(solicitud).some(valor => 
            String(valor).toLowerCase().includes(filtros.busqueda.toLowerCase())
          )) {
            return false
          }
          
          // Filtro por estado
          if (filtros.estado !== 'Todos' && solicitud.estado !== filtros.estado) {
            return false
          }
          
          // Filtro por área
          if (filtros.area !== 'Todas' && solicitud.areaProyecto !== filtros.area) {
            return false
          }
          
          // Filtro por fecha desde
          if (filtros.fechaDesde && solicitud.fechaIngreso < filtros.fechaDesde) {
            return false
          }
          
          // Filtro por fecha hasta
          if (filtros.fechaHasta && solicitud.fechaIngreso > filtros.fechaHasta) {
            return false
          }
          
          // Filtro por cliente
          if (filtros.cliente && solicitud.cliente !== filtros.cliente) {
            return false
          }
          
          // Filtro por vendedor
          if (filtros.vendedor && solicitud.vendedor !== filtros.vendedor) {
            return false
          }
          
          return true
        })
      },
      
      getEstadisticas: () => {
        const solicitudes = get().solicitudes
        const total = solicitudes.length
        const enCotizacion = solicitudes.filter(s => s.estado === 'En Cotización').length
        const aprobados = solicitudes.filter(s => s.estado === 'Aprobado').length
        const rechazados = solicitudes.filter(s => s.estado === 'Rechazado').length
        const completados = solicitudes.filter(s => s.estado === 'Completado').length
        const montoTotal = solicitudes.reduce((sum, s) => sum + (s.monto || 0), 0)
        
        const solicitudesConOC = solicitudes.filter(s => s.fechaEntregaOC)
        const tiemposTotales = solicitudesConOC.reduce((sum, s) => {
          if (s.fechaEntregaOC) {
            const inicio = new Date(s.fechaIngreso)
            const fin = new Date(s.fechaEntregaOC)
            const dias = Math.floor((fin.getTime() - inicio.getTime()) / (1000 * 60 * 60 * 24))
            return sum + dias
          }
          return sum
        }, 0)
        
        return {
          total,
          enCotizacion,
          aprobados,
          rechazados,
          completados,
          montoTotal,
          tasaAprobacion: total > 0 ? (aprobados / total) * 100 : 0,
          tiempoPromedioAprobacion: solicitudesConOC.length > 0 ? tiemposTotales / solicitudesConOC.length : 0
        }
      }
    }),
    {
      name: 'solicitudes-storage'
    }
  )
)
