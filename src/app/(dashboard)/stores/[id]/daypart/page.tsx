'use client'

import { useState } from 'react'
import { useParams } from 'next/navigation'
import Link from 'next/link'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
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
import { ArrowLeft, Clock, TrendingUp } from 'lucide-react'

const DAY_NAMES = ['Domingo', 'Lunes', 'Martes', 'Miercoles', 'Jueves', 'Viernes', 'Sabado']

// Generate hourly daypart data (6:00 - 23:00 = 17 hours)
const generateDaypartData = (dayOfWeek: number) => {
  const hours = []
  let totalProjectedSales = 0
  let totalProjectedTrans = 0

  // First pass to calculate totals
  for (let h = 6; h < 23; h++) {
    const baseTransactions = Math.floor(Math.random() * 40) + 10
    const avgTicket = Math.floor(Math.random() * 10) + 18
    totalProjectedSales += baseTransactions * avgTicket
    totalProjectedTrans += baseTransactions
  }

  // Second pass to create data with percentages
  for (let h = 6; h < 23; h++) {
    const projectedTransactions = Math.floor(Math.random() * 40) + 10
    const projectedAvgTicket = Math.floor(Math.random() * 10) + 18
    const projectedSales = projectedTransactions * projectedAvgTicket

    const actualTransactions = projectedTransactions + Math.floor(Math.random() * 10) - 5
    const actualAvgTicket = projectedAvgTicket + Math.floor(Math.random() * 4) - 2
    const actualSales = actualTransactions * actualAvgTicket

    hours.push({
      hour: h,
      hourLabel: `${String(h).padStart(2, '0')}:00-${String(h + 1).padStart(2, '0')}:00`,
      projectedSales,
      projectedTransactions,
      projectedAvgTicket,
      actualSales,
      actualTransactions,
      actualAvgTicket,
      salesPercentOfDay: ((projectedSales / totalProjectedSales) * 100).toFixed(1),
      transactionPercentOfDay: ((projectedTransactions / totalProjectedTrans) * 100).toFixed(1),
    })
  }

  return hours
}

export default function DaypartPage() {
  const params = useParams()
  const [selectedWeek, setSelectedWeek] = useState('51')
  const [selectedDay, setSelectedDay] = useState('1') // Monday

  const daypartData = generateDaypartData(parseInt(selectedDay))

  const totals = daypartData.reduce(
    (acc, hour) => ({
      projectedSales: acc.projectedSales + hour.projectedSales,
      projectedTransactions: acc.projectedTransactions + hour.projectedTransactions,
      actualSales: acc.actualSales + hour.actualSales,
      actualTransactions: acc.actualTransactions + hour.actualTransactions,
    }),
    { projectedSales: 0, projectedTransactions: 0, actualSales: 0, actualTransactions: 0 }
  )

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
          <h2 className="text-3xl font-bold tracking-tight">Daypart por Hora</h2>
          <p className="text-muted-foreground">
            Ventas y transacciones por franja horaria (17 franjas)
          </p>
        </div>
        <div className="flex gap-2">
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
      </div>

      {/* Summary Stats */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Venta Proyectada</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">${totals.projectedSales.toLocaleString()}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Venta Real</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">${totals.actualSales.toLocaleString()}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Trans. Proyectadas</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totals.projectedTransactions}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Trans. Reales</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totals.actualTransactions}</div>
          </CardContent>
        </Card>
      </div>

      {/* Day Tabs */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Clock className="h-5 w-5" />
            Semana {selectedWeek} - Detalle por Hora
          </CardTitle>
          <CardDescription>
            Selecciona un dia para ver el desglose por hora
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

            {DAY_NAMES.map((day, index) => (
              <TabsContent key={index} value={String(index)} className="mt-4">
                <div className="rounded-md border">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Hora</TableHead>
                        <TableHead className="text-right">Vta Proy</TableHead>
                        <TableHead className="text-right">Trans</TableHead>
                        <TableHead className="text-right">Ticket</TableHead>
                        <TableHead className="text-right">Vta Real</TableHead>
                        <TableHead className="text-right">Trans R</TableHead>
                        <TableHead className="text-right">Ticket R</TableHead>
                        <TableHead className="text-right">% Vta Dia</TableHead>
                        <TableHead className="text-right">% Trans</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {daypartData.map((hour) => (
                        <TableRow key={hour.hour}>
                          <TableCell className="font-mono font-medium">
                            {hour.hourLabel}
                          </TableCell>
                          <TableCell className="text-right font-mono">
                            ${hour.projectedSales.toLocaleString()}
                          </TableCell>
                          <TableCell className="text-right">
                            {hour.projectedTransactions}
                          </TableCell>
                          <TableCell className="text-right font-mono">
                            ${hour.projectedAvgTicket}
                          </TableCell>
                          <TableCell className="text-right font-mono">
                            ${hour.actualSales.toLocaleString()}
                          </TableCell>
                          <TableCell className="text-right">
                            {hour.actualTransactions}
                          </TableCell>
                          <TableCell className="text-right font-mono">
                            ${hour.actualAvgTicket}
                          </TableCell>
                          <TableCell className="text-right">
                            <Badge variant="outline">{hour.salesPercentOfDay}%</Badge>
                          </TableCell>
                          <TableCell className="text-right">
                            <Badge variant="secondary">{hour.transactionPercentOfDay}%</Badge>
                          </TableCell>
                        </TableRow>
                      ))}
                      {/* Totals Row */}
                      <TableRow className="bg-muted/50 font-bold">
                        <TableCell>TOTAL</TableCell>
                        <TableCell className="text-right font-mono">
                          ${totals.projectedSales.toLocaleString()}
                        </TableCell>
                        <TableCell className="text-right">
                          {totals.projectedTransactions}
                        </TableCell>
                        <TableCell className="text-right font-mono">
                          ${Math.round(totals.projectedSales / totals.projectedTransactions)}
                        </TableCell>
                        <TableCell className="text-right font-mono">
                          ${totals.actualSales.toLocaleString()}
                        </TableCell>
                        <TableCell className="text-right">
                          {totals.actualTransactions}
                        </TableCell>
                        <TableCell className="text-right font-mono">
                          ${Math.round(totals.actualSales / totals.actualTransactions)}
                        </TableCell>
                        <TableCell className="text-right">
                          <Badge>100%</Badge>
                        </TableCell>
                        <TableCell className="text-right">
                          <Badge>100%</Badge>
                        </TableCell>
                      </TableRow>
                    </TableBody>
                  </Table>
                </div>
              </TabsContent>
            ))}
          </Tabs>
        </CardContent>
      </Card>
    </div>
  )
}
