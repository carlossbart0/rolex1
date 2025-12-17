'use client'

import { useState } from 'react'
import { useParams } from 'next/navigation'
import Link from 'next/link'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { ArrowLeft, Clock, Calculator, Settings } from 'lucide-react'

const DAY_NAMES = ['Domingo', 'Lunes', 'Martes', 'Miercoles', 'Jueves', 'Viernes', 'Sabado']

interface TPHHConfig {
  tphhBase: number
  openingHours: number
  closingHours: number
}

// Generate ideal hours data
const generateIdealHoursData = (dayOfWeek: number, config: TPHHConfig) => {
  const hours = []

  for (let h = 6; h < 23; h++) {
    const transactions = Math.floor(Math.random() * 40) + 10
    const baseHours = (transactions * config.tphhBase) / 60

    const isOpening = h === 6
    const isClosing = h === 22

    let additionalHours = 0
    if (isOpening) additionalHours = config.openingHours
    if (isClosing) additionalHours = config.closingHours

    const totalHours = baseHours + additionalHours

    hours.push({
      hour: h,
      hourLabel: `${String(h).padStart(2, '0')}:00-${String(h + 1).padStart(2, '0')}:00`,
      transactions,
      baseHours: Math.round(baseHours * 100) / 100,
      additionalHours,
      totalHours: Math.round(totalHours * 100) / 100,
      isOpening,
      isClosing,
    })
  }

  return hours
}

export default function IdealHoursPage() {
  const params = useParams()
  const [selectedWeek, setSelectedWeek] = useState('51')
  const [selectedDay, setSelectedDay] = useState('1')

  // TPHH Configuration
  const [config, setConfig] = useState<TPHHConfig>({
    tphhBase: 3, // 3 minutes per ticket
    openingHours: 2,
    closingHours: 1.5,
  })

  const hoursData = generateIdealHoursData(parseInt(selectedDay), config)

  // Calculate totals
  const totals = hoursData.reduce(
    (acc, hour) => ({
      transactions: acc.transactions + hour.transactions,
      baseHours: acc.baseHours + hour.baseHours,
      additionalHours: acc.additionalHours + hour.additionalHours,
      totalHours: acc.totalHours + hour.totalHours,
    }),
    { transactions: 0, baseHours: 0, additionalHours: 0, totalHours: 0 }
  )

  // Calculate weekly totals (simplified)
  const weeklyTotals = {
    openingHours: config.openingHours * 7,
    salesHours: totals.baseHours * 7,
    closingHours: config.closingHours * 7,
    totalHours: totals.totalHours * 7,
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="icon" asChild>
          <Link href={`/stores/${params.id}`}>
            <ArrowLeft className="h-5 w-5" />
          </Link>
        </Button>
        <div className="flex-1">
          <h2 className="text-3xl font-bold tracking-tight">Horas Ideales</h2>
          <p className="text-muted-foreground">
            Calculo de horas hombre basado en TPHH y transacciones
          </p>
        </div>
        <Select value={selectedWeek} onValueChange={setSelectedWeek}>
          <SelectTrigger className="w-[140px]">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {Array.from({ length: 52 }, (_, i) => (
              <SelectItem key={i + 1} value={String(i + 1)}>
                Semana {i + 1}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {/* TPHH Configuration */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Settings className="h-5 w-5" />
            Configuracion TPHH - Tienda
          </CardTitle>
          <CardDescription>
            Tiempo Promedio Hora Hombre (minutos por ticket)
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-3">
            <div className="space-y-2">
              <Label htmlFor="tphhBase">TPHH Base (min/ticket)</Label>
              <Input
                id="tphhBase"
                type="number"
                step="0.5"
                value={config.tphhBase}
                onChange={(e) => setConfig({ ...config, tphhBase: parseFloat(e.target.value) || 0 })}
              />
              <p className="text-xs text-muted-foreground">Minutos por cada ticket</p>
            </div>
            <div className="space-y-2">
              <Label htmlFor="openingHours">Horas Apertura (fijas)</Label>
              <Input
                id="openingHours"
                type="number"
                step="0.5"
                value={config.openingHours}
                onChange={(e) => setConfig({ ...config, openingHours: parseFloat(e.target.value) || 0 })}
              />
              <p className="text-xs text-muted-foreground">Horas adicionales en apertura</p>
            </div>
            <div className="space-y-2">
              <Label htmlFor="closingHours">Horas Cierre (fijas)</Label>
              <Input
                id="closingHours"
                type="number"
                step="0.5"
                value={config.closingHours}
                onChange={(e) => setConfig({ ...config, closingHours: parseFloat(e.target.value) || 0 })}
              />
              <p className="text-xs text-muted-foreground">Horas adicionales en cierre</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Weekly Summary */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Horas Apertura</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{weeklyTotals.openingHours.toFixed(1)} hrs</div>
            <p className="text-xs text-muted-foreground">Semana</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Horas Ventas</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{weeklyTotals.salesHours.toFixed(1)} hrs</div>
            <p className="text-xs text-muted-foreground">Semana</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Horas Cierre</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{weeklyTotals.closingHours.toFixed(1)} hrs</div>
            <p className="text-xs text-muted-foreground">Semana</p>
          </CardContent>
        </Card>
        <Card className="bg-primary/5 border-primary">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Ideal Semana</CardTitle>
            <Calculator className="h-4 w-4 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-primary">{weeklyTotals.totalHours.toFixed(1)} hrs</div>
            <p className="text-xs text-muted-foreground">Horas hombre ideales</p>
          </CardContent>
        </Card>
      </div>

      {/* Daily Detail */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Clock className="h-5 w-5" />
            Calculo por Dia y Hora
          </CardTitle>
          <CardDescription>
            Formula: Horas = (Transacciones x TPHH) / 60 + Horas Fijas
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Tabs value={selectedDay} onValueChange={setSelectedDay}>
            <TabsList className="grid w-full grid-cols-7">
              {DAY_NAMES.map((day, index) => (
                <TabsTrigger key={index} value={String(index)}>
                  {day.substring(0, 3)}
                </TabsTrigger>
              ))}
            </TabsList>

            {DAY_NAMES.map((_, index) => (
              <TabsContent key={index} value={String(index)} className="mt-4">
                <div className="rounded-md border">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Hora</TableHead>
                        <TableHead className="text-right">Transacciones</TableHead>
                        <TableHead className="text-right">Hrs Base</TableHead>
                        <TableHead className="text-right">Hrs Adicionales</TableHead>
                        <TableHead className="text-right">Total Horas</TableHead>
                        <TableHead className="text-center">Tipo</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {hoursData.map((hour) => (
                        <TableRow key={hour.hour}>
                          <TableCell className="font-mono font-medium">
                            {hour.hourLabel}
                          </TableCell>
                          <TableCell className="text-right">
                            {hour.transactions}
                          </TableCell>
                          <TableCell className="text-right font-mono">
                            {hour.baseHours.toFixed(2)}
                          </TableCell>
                          <TableCell className="text-right font-mono">
                            {hour.additionalHours > 0 ? `+${hour.additionalHours}` : '-'}
                          </TableCell>
                          <TableCell className="text-right font-mono font-bold">
                            {hour.totalHours.toFixed(2)}
                          </TableCell>
                          <TableCell className="text-center">
                            {hour.isOpening && <Badge variant="default">Apertura</Badge>}
                            {hour.isClosing && <Badge variant="secondary">Cierre</Badge>}
                            {!hour.isOpening && !hour.isClosing && <Badge variant="outline">Venta</Badge>}
                          </TableCell>
                        </TableRow>
                      ))}
                      {/* Totals Row */}
                      <TableRow className="bg-muted/50 font-bold">
                        <TableCell>TOTAL DIA</TableCell>
                        <TableCell className="text-right">
                          {totals.transactions}
                        </TableCell>
                        <TableCell className="text-right font-mono">
                          {totals.baseHours.toFixed(2)}
                        </TableCell>
                        <TableCell className="text-right font-mono">
                          +{totals.additionalHours.toFixed(1)}
                        </TableCell>
                        <TableCell className="text-right font-mono text-primary">
                          {totals.totalHours.toFixed(2)} hrs
                        </TableCell>
                        <TableCell></TableCell>
                      </TableRow>
                    </TableBody>
                  </Table>
                </div>

                {/* Day Summary */}
                <div className="mt-4 rounded-lg border bg-muted/30 p-4">
                  <h4 className="font-semibold mb-2">Resumen del Dia</h4>
                  <div className="grid grid-cols-4 gap-4 text-sm">
                    <div>
                      <span className="text-muted-foreground">Apertura:</span>
                      <span className="ml-2 font-medium">{config.openingHours} hrs</span>
                    </div>
                    <div>
                      <span className="text-muted-foreground">Ventas:</span>
                      <span className="ml-2 font-medium">{totals.baseHours.toFixed(1)} hrs</span>
                    </div>
                    <div>
                      <span className="text-muted-foreground">Cierre:</span>
                      <span className="ml-2 font-medium">{config.closingHours} hrs</span>
                    </div>
                    <div>
                      <span className="text-muted-foreground">Total:</span>
                      <span className="ml-2 font-bold text-primary">{totals.totalHours.toFixed(1)} hrs</span>
                    </div>
                  </div>
                </div>
              </TabsContent>
            ))}
          </Tabs>
        </CardContent>
      </Card>
    </div>
  )
}
