'use client'

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import {
  Building2,
  Users,
  Clock,
  DollarSign,
  TrendingUp,
  TrendingDown,
  AlertTriangle,
} from 'lucide-react'

// Demo data
const stats = [
  {
    title: 'Total Tiendas',
    value: '500',
    description: '485 activas',
    icon: Building2,
    trend: null,
  },
  {
    title: 'Empleados Activos',
    value: '4,250',
    description: '+120 este mes',
    icon: Users,
    trend: 'up',
  },
  {
    title: 'Horas Programadas',
    value: '127,500',
    description: 'Esta semana',
    icon: Clock,
    trend: null,
  },
  {
    title: 'Nomina Mensual',
    value: '$2.1M',
    description: '2.3% de ventas',
    icon: DollarSign,
    trend: 'down',
  },
]

const alerts = [
  {
    store: '045 - Plaza Norte',
    type: 'Horas por debajo',
    value: '-15%',
    severity: 'warning',
  },
  {
    store: '128 - Centro Comercial',
    type: 'Sin horarios asignados',
    value: 'Semana 52',
    severity: 'error',
  },
  {
    store: '203 - Terminal Sur',
    type: 'Nomina alta',
    value: '3.8%',
    severity: 'warning',
  },
]

const topStores = [
  { code: '001', name: 'Centro Historico', sales: '$125,000', compliance: '98%' },
  { code: '023', name: 'Mall Principal', sales: '$118,500', compliance: '95%' },
  { code: '089', name: 'Zona Rosa', sales: '$112,300', compliance: '97%' },
  { code: '156', name: 'Plaza Mayor', sales: '$108,900', compliance: '94%' },
  { code: '234', name: 'Centro Comercial', sales: '$105,200', compliance: '96%' },
]

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-bold tracking-tight">Dashboard</h2>
        <p className="text-muted-foreground">
          Resumen general del sistema de gestion de horarios
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <Card key={stat.title}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">{stat.title}</CardTitle>
              <stat.icon className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="flex items-center gap-2">
                <div className="text-2xl font-bold">{stat.value}</div>
                {stat.trend === 'up' && (
                  <TrendingUp className="h-4 w-4 text-green-500" />
                )}
                {stat.trend === 'down' && (
                  <TrendingDown className="h-4 w-4 text-red-500" />
                )}
              </div>
              <p className="text-xs text-muted-foreground">{stat.description}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {/* Alerts */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <AlertTriangle className="h-5 w-5 text-yellow-500" />
              Alertas
            </CardTitle>
            <CardDescription>Tiendas que requieren atencion</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {alerts.map((alert, index) => (
                <div
                  key={index}
                  className="flex items-center justify-between rounded-lg border p-3"
                >
                  <div>
                    <p className="font-medium">{alert.store}</p>
                    <p className="text-sm text-muted-foreground">{alert.type}</p>
                  </div>
                  <Badge
                    variant={alert.severity === 'error' ? 'destructive' : 'secondary'}
                  >
                    {alert.value}
                  </Badge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Top Stores */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TrendingUp className="h-5 w-5 text-green-500" />
              Top Tiendas
            </CardTitle>
            <CardDescription>Mejores tiendas por ventas esta semana</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {topStores.map((store, index) => (
                <div
                  key={store.code}
                  className="flex items-center justify-between"
                >
                  <div className="flex items-center gap-3">
                    <span className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/10 text-sm font-bold">
                      {index + 1}
                    </span>
                    <div>
                      <p className="font-medium">{store.code} - {store.name}</p>
                      <p className="text-sm text-muted-foreground">{store.sales}</p>
                    </div>
                  </div>
                  <Badge variant="outline">{store.compliance}</Badge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Weekly Summary */}
      <Card>
        <CardHeader>
          <CardTitle>Resumen Semanal</CardTitle>
          <CardDescription>Semana 51 - Diciembre 2025</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-4">
            <div className="rounded-lg border p-4 text-center">
              <p className="text-sm text-muted-foreground">Ventas Totales</p>
              <p className="text-2xl font-bold">$8.5M</p>
              <p className="text-xs text-green-500">+5.2% vs semana anterior</p>
            </div>
            <div className="rounded-lg border p-4 text-center">
              <p className="text-sm text-muted-foreground">Transacciones</p>
              <p className="text-2xl font-bold">425,000</p>
              <p className="text-xs text-green-500">+3.8% vs semana anterior</p>
            </div>
            <div className="rounded-lg border p-4 text-center">
              <p className="text-sm text-muted-foreground">Ticket Promedio</p>
              <p className="text-2xl font-bold">$20.00</p>
              <p className="text-xs text-green-500">+1.3% vs semana anterior</p>
            </div>
            <div className="rounded-lg border p-4 text-center">
              <p className="text-sm text-muted-foreground">Cumplimiento Horas</p>
              <p className="text-2xl font-bold">96.5%</p>
              <p className="text-xs text-yellow-500">-0.5% vs semana anterior</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
