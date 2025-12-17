'use client'

import { useParams } from 'next/navigation'
import Link from 'next/link'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import {
  CalendarDays,
  Clock,
  DollarSign,
  Calendar,
  Users,
  TrendingUp,
  ArrowLeft,
} from 'lucide-react'

// Demo store data
const getStoreData = (id: string) => ({
  id,
  code: '001',
  name: 'Centro Historico',
  address: 'Av. Principal 123',
  city: 'Ciudad Capital',
  region: 'Norte',
  phone: '+1234567890',
  active: true,
  operatingHours: {
    openTime: '06:00',
    closeTime: '23:00',
  },
  stats: {
    employees: 15,
    weeklyHours: 320,
    idealHours: 297.5,
    compliance: 98,
    weeklySales: 140000,
    monthlySales: 560000,
    payrollPercent: 2.1,
  },
})

const modules = [
  {
    title: '52 Semanas',
    description: 'Gestion de ventas semanales y comparativas',
    icon: CalendarDays,
    href: 'weeks',
    stats: 'Semana actual: 51',
  },
  {
    title: 'Daypart',
    description: 'Ventas y transacciones por hora (16-18 franjas)',
    icon: Clock,
    href: 'daypart',
    stats: '17 franjas horarias',
  },
  {
    title: 'Horas Ideales',
    description: 'Calculo de horas hombre por TPHH',
    icon: Clock,
    href: 'ideal-hours',
    stats: '297.5 hrs/semana',
  },
  {
    title: 'Nomina Express',
    description: 'Calculadora de nomina y asignacion de personal',
    icon: DollarSign,
    href: 'payroll',
    stats: '2.1% de ventas',
  },
  {
    title: 'Calendario',
    description: 'Horarios semanales y dias libres',
    icon: Calendar,
    href: 'schedule',
    stats: '15 empleados activos',
  },
  {
    title: 'Empleados',
    description: 'Gestion de personal de la tienda',
    icon: Users,
    href: 'employees',
    stats: '15 empleados',
  },
]

export default function StoreDetailPage() {
  const params = useParams()
  const store = getStoreData(params.id as string)

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="icon" asChild>
          <Link href="/stores">
            <ArrowLeft className="h-5 w-5" />
          </Link>
        </Button>
        <div className="flex-1">
          <div className="flex items-center gap-3">
            <h2 className="text-3xl font-bold tracking-tight">
              {store.code} - {store.name}
            </h2>
            <Badge variant={store.active ? 'default' : 'destructive'}>
              {store.active ? 'Activa' : 'Inactiva'}
            </Badge>
          </div>
          <p className="text-muted-foreground">
            {store.address}, {store.city} | Region: {store.region}
          </p>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Ventas Semana</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">${store.stats.weeklySales.toLocaleString()}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Horas Programadas</CardTitle>
            <Clock className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{store.stats.weeklyHours}</div>
            <p className="text-xs text-muted-foreground">
              Ideal: {store.stats.idealHours}
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Cumplimiento</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">{store.stats.compliance}%</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Nomina %</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{store.stats.payrollPercent}%</div>
            <p className="text-xs text-muted-foreground">de ventas</p>
          </CardContent>
        </Card>
      </div>

      {/* Modules Grid */}
      <div>
        <h3 className="mb-4 text-lg font-semibold">Modulos de Gestion</h3>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {modules.map((module) => (
            <Card key={module.href} className="hover:border-primary/50 transition-colors">
              <Link href={`/stores/${store.id}/${module.href}`}>
                <CardHeader>
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                      <module.icon className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <CardTitle className="text-lg">{module.title}</CardTitle>
                      <CardDescription>{module.description}</CardDescription>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-sm font-medium text-muted-foreground">{module.stats}</p>
                </CardContent>
              </Link>
            </Card>
          ))}
        </div>
      </div>

      {/* Store Info */}
      <Card>
        <CardHeader>
          <CardTitle>Informacion de la Tienda</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-2">
            <div>
              <p className="text-sm font-medium text-muted-foreground">Horario de Operacion</p>
              <p className="text-lg">{store.operatingHours.openTime} - {store.operatingHours.closeTime}</p>
            </div>
            <div>
              <p className="text-sm font-medium text-muted-foreground">Telefono</p>
              <p className="text-lg">{store.phone}</p>
            </div>
            <div>
              <p className="text-sm font-medium text-muted-foreground">Empleados</p>
              <p className="text-lg">{store.stats.employees} activos</p>
            </div>
            <div>
              <p className="text-sm font-medium text-muted-foreground">Ventas Mensuales</p>
              <p className="text-lg">${store.stats.monthlySales.toLocaleString()}</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
