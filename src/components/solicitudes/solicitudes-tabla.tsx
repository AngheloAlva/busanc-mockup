'use client'

import { useState } from 'react'
import { useSolicitudesStore, EstadoSolicitud, AreaProyecto } from '@/store/solicitudes-store'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Search, Filter, Download, Eye, Edit, Trash2 } from 'lucide-react'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'

export function SolicitudesTabla() {
  const { getSolicitudesFiltradas, setFiltros, filtros, eliminarSolicitud } = useSolicitudesStore()
  const [mostrarFiltros, setMostrarFiltros] = useState(false)
  
  const solicitudes = getSolicitudesFiltradas()
  
  const estadoColores = {
    'En Cotización': 'bg-blue-500',
    'Esperando Aprobación': 'bg-yellow-500',
    'Aprobado': 'bg-green-500',
    'Rechazado': 'bg-red-500',
    'En Desarrollo': 'bg-purple-500',
    'Completado': 'bg-cyan-500'
  }
  
  const estados: Array<EstadoSolicitud | 'Todos'> = [
    'Todos',
    'En Cotización',
    'Esperando Aprobación',
    'Aprobado',
    'Rechazado',
    'En Desarrollo',
    'Completado'
  ]
  
  const areas: Array<AreaProyecto | 'Todas'> = [
    'Todas',
    'Ingeniería',
    'Fabricación Metálica',
    'Fabricación Goma',
    'Pintura',
    'Calidad',
    'Despacho'
  ]
  
  const clientes = [...new Set(solicitudes.map(s => s.cliente))].sort()
  const vendedores = [...new Set(solicitudes.map(s => s.vendedor))].sort()
  
  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle>Lista de Solicitudes</CardTitle>
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm">
              <Download className="h-4 w-4 mr-2" />
              Exportar
            </Button>
          </div>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Barra de búsqueda y filtros */}
        <div className="space-y-4">
          <div className="flex items-center gap-2">
            <div className="relative flex-1">
              <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Buscar por cualquier campo..."
                value={filtros.busqueda}
                onChange={(e) => setFiltros({ busqueda: e.target.value })}
                className="pl-8"
              />
            </div>
            <Button
              variant="outline"
              onClick={() => setMostrarFiltros(!mostrarFiltros)}
            >
              <Filter className="h-4 w-4 mr-2" />
              Filtros
            </Button>
          </div>
          
          {/* Panel de filtros expandible */}
          {mostrarFiltros && (
            <div className="grid gap-4 md:grid-cols-3 lg:grid-cols-4 p-4 border rounded-lg bg-muted/50">
              <div className="space-y-2">
                <label className="text-sm font-medium">Estado</label>
                <Select
                  value={filtros.estado}
                  onValueChange={(value) => setFiltros({ estado: value as EstadoSolicitud | 'Todos' })}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {estados.map(estado => (
                      <SelectItem key={estado} value={estado}>
                        {estado}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              
              <div className="space-y-2">
                <label className="text-sm font-medium">Área</label>
                <Select
                  value={filtros.area}
                  onValueChange={(value) => setFiltros({ area: value as AreaProyecto | 'Todas' })}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {areas.map(area => (
                      <SelectItem key={area} value={area}>
                        {area}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              
              <div className="space-y-2">
                <label className="text-sm font-medium">Cliente</label>
                <Select
                  value={filtros.cliente || 'Todos'}
                  onValueChange={(value) => setFiltros({ cliente: value === 'Todos' ? null : value })}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Todos">Todos</SelectItem>
                    {clientes.map(cliente => (
                      <SelectItem key={cliente} value={cliente}>
                        {cliente}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              
              <div className="space-y-2">
                <label className="text-sm font-medium">Vendedor</label>
                <Select
                  value={filtros.vendedor || 'Todos'}
                  onValueChange={(value) => setFiltros({ vendedor: value === 'Todos' ? null : value })}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Todos">Todos</SelectItem>
                    {vendedores.map(vendedor => (
                      <SelectItem key={vendedor} value={vendedor}>
                        {vendedor}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              
              <div className="space-y-2">
                <label className="text-sm font-medium">Fecha Desde</label>
                <Input
                  type="date"
                  value={filtros.fechaDesde || ''}
                  onChange={(e) => setFiltros({ fechaDesde: e.target.value || null })}
                />
              </div>
              
              <div className="space-y-2">
                <label className="text-sm font-medium">Fecha Hasta</label>
                <Input
                  type="date"
                  value={filtros.fechaHasta || ''}
                  onChange={(e) => setFiltros({ fechaHasta: e.target.value || null })}
                />
              </div>
              
              <div className="flex items-end">
                <Button
                  variant="outline"
                  onClick={() => setFiltros({
                    busqueda: '',
                    estado: 'Todos',
                    area: 'Todas',
                    fechaDesde: null,
                    fechaHasta: null,
                    cliente: null,
                    vendedor: null
                  })}
                >
                  Limpiar Filtros
                </Button>
              </div>
            </div>
          )}
        </div>
        
        {/* Tabla */}
        <div className="rounded-md border">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Número</TableHead>
                <TableHead>Código Proyecto</TableHead>
                <TableHead>Área Proyecto</TableHead>
                <TableHead>Nombre Proyecto</TableHead>
                <TableHead>Nombre Ingreso</TableHead>
                <TableHead>Vendedor</TableHead>
                <TableHead>Fecha Ingreso</TableHead>
                <TableHead>Fecha Entrega OC</TableHead>
                <TableHead>Cliente</TableHead>
                <TableHead>Estado</TableHead>
                <TableHead className="text-right">Acciones</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {solicitudes.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={11} className="text-center text-muted-foreground">
                    No se encontraron solicitudes
                  </TableCell>
                </TableRow>
              ) : (
                solicitudes.slice(0, 10).map((solicitud) => (
                  <TableRow key={solicitud.id}>
                    <TableCell className="font-medium">{solicitud.numero}</TableCell>
                    <TableCell>{solicitud.codigoProyecto}</TableCell>
                    <TableCell>{solicitud.areaProyecto}</TableCell>
                    <TableCell className="max-w-[200px] truncate" title={solicitud.nombreProyectoIngenieria}>
                      {solicitud.nombreProyectoIngenieria}
                    </TableCell>
                    <TableCell className="max-w-[150px] truncate" title={solicitud.nombreIngreso}>
                      {solicitud.nombreIngreso}
                    </TableCell>
                    <TableCell>{solicitud.vendedor}</TableCell>
                    <TableCell>{new Date(solicitud.fechaIngreso).toLocaleDateString('es-CL')}</TableCell>
                    <TableCell>
                      {solicitud.fechaEntregaOC 
                        ? new Date(solicitud.fechaEntregaOC).toLocaleDateString('es-CL')
                        : '-'
                      }
                    </TableCell>
                    <TableCell>{solicitud.cliente}</TableCell>
                    <TableCell>
                      <Badge className={`${estadoColores[solicitud.estado]} text-white`}>
                        {solicitud.estado}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right">
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="sm">•••</Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuLabel>Acciones</DropdownMenuLabel>
                          <DropdownMenuSeparator />
                          <DropdownMenuItem>
                            <Eye className="h-4 w-4 mr-2" />
                            Ver Detalles
                          </DropdownMenuItem>
                          <DropdownMenuItem>
                            <Edit className="h-4 w-4 mr-2" />
                            Editar
                          </DropdownMenuItem>
                          <DropdownMenuItem 
                            className="text-red-600"
                            onClick={() => eliminarSolicitud(solicitud.id)}
                          >
                            <Trash2 className="h-4 w-4 mr-2" />
                            Eliminar
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </div>
        
        {/* Información de resultados */}
        <div className="flex items-center justify-between text-sm text-muted-foreground">
          <div>
            Mostrando {Math.min(10, solicitudes.length)} de {solicitudes.length} solicitudes
          </div>
          {solicitudes.length > 10 && (
            <Button variant="outline" size="sm">
              Ver más
            </Button>
          )}
        </div>
      </CardContent>
    </Card>
  )
}
