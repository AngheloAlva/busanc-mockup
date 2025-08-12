'use client'

import { useSolicitudesStore } from '@/store/solicitudes-store'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { 
  TrendingUp, 
  FileText, 
  CheckCircle, 
  XCircle, 
  Clock,
  DollarSign
} from 'lucide-react'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend } from 'recharts'

export function SolicitudesResumen() {
  const { getEstadisticas, solicitudes } = useSolicitudesStore()
  const stats = getEstadisticas()
  
  // Datos para gráfico de barras por área
  const datosPorArea = Object.entries(
    solicitudes.reduce((acc, sol) => {
      acc[sol.areaProyecto] = (acc[sol.areaProyecto] || 0) + 1
      return acc
    }, {} as Record<string, number>)
  ).map(([area, cantidad]) => ({ area, cantidad }))
  
  // Datos para gráfico circular por estado
  const datosPorEstado = Object.entries(
    solicitudes.reduce((acc, sol) => {
      acc[sol.estado] = (acc[sol.estado] || 0) + 1
      return acc
    }, {} as Record<string, number>)
  ).map(([estado, cantidad]) => ({ estado, cantidad }))
  
  const coloresEstado = {
    'En Cotización': '#3b82f6',
    'Esperando Aprobación': '#f59e0b',
    'Aprobado': '#10b981',
    'Rechazado': '#ef4444',
    'En Desarrollo': '#8b5cf6',
    'Completado': '#06b6d4'
  }
  
  return (
    <div className="space-y-4">
      {/* Tarjetas de métricas */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Solicitudes</CardTitle>
            <FileText className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.total}</div>
            <p className="text-xs text-muted-foreground">
              {stats.enCotizacion} en cotización
            </p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Tasa Aprobación</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.tasaAprobacion.toFixed(1)}%</div>
            <p className="text-xs text-muted-foreground">
              {stats.aprobados} aprobados de {stats.total}
            </p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Tiempo Promedio</CardTitle>
            <Clock className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.tiempoPromedioAprobacion.toFixed(0)} días</div>
            <p className="text-xs text-muted-foreground">
              Hasta aprobación OC
            </p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Monto Total</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              ${(stats.montoTotal / 1000000).toFixed(1)}M
            </div>
            <p className="text-xs text-muted-foreground">
              En solicitudes activas
            </p>
          </CardContent>
        </Card>
      </div>
      
      {/* Gráficos */}
      <div className="grid gap-4 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Solicitudes por Área</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={datosPorArea}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis 
                  dataKey="area" 
                  angle={-45}
                  textAnchor="end"
                  height={100}
                  fontSize={12}
                />
                <YAxis />
                <Tooltip />
                <Bar dataKey="cantidad" fill="#3b82f6" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader>
            <CardTitle>Distribución por Estado</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={datosPorEstado}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ estado, percent }) => `${estado}: ${(percent * 100).toFixed(0)}%`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="cantidad"
                >
                  {datosPorEstado.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={coloresEstado[entry.estado as keyof typeof coloresEstado] || '#666'} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
