'use client'

import { useState } from 'react'
import { useParams } from 'next/navigation'
import Link from 'next/link'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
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
import { ArrowLeft, TrendingUp, TrendingDown, Calendar } from 'lucide-react'

// Generate 52 weeks of demo data
const generateWeeksData = () => {
  const weeks = []
  const baseDate = new Date(2025, 0, 1) // Jan 1, 2025

  for (let i = 1; i <= 52; i++) {
    const startDate = new Date(baseDate)
    startDate.setDate(baseDate.getDate() + (i - 1) * 7)
    const endDate = new Date(startDate)
    endDate.setDate(startDate.getDate() + 6)

    const previousSales = Math.floor(Math.random() * 50000) + 100000
    const currentSales = previousSales + Math.floor(Math.random() * 20000) - 10000
    const diff = currentSales - previousSales
    const diffPercent = ((diff / previousSales) * 100).toFixed(2)

    weeks.push({
      weekNumber: i,
      year: 2025,
      startDate: startDate.toLocaleDateString('es-ES', { day: '2-digit', month: '2-digit' }),
      endDate: endDate.toLocaleDateString('es-ES', { day: '2-digit', month: '2-digit' }),
      previousSales,
      currentSales,
      salesDiffAmount: diff,
      salesDiffPercent: parseFloat(diffPercent),
    })
  }
  return weeks
}

const weeksData = generateWeeksData()

export default function WeeksPage() {
  const params = useParams()
  const [selectedYear, setSelectedYear] = useState('2025')

  const totalCurrentSales = weeksData.reduce((sum, w) => sum + w.currentSales, 0)
  const totalPreviousSales = weeksData.reduce((sum, w) => sum + w.previousSales, 0)
  const totalDiff = totalCurrentSales - totalPreviousSales
  const totalDiffPercent = ((totalDiff / totalPreviousSales) * 100).toFixed(2)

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
          <h2 className="text-3xl font-bold tracking-tight">52 Semanas</h2>
          <p className="text-muted-foreground">
            Gestion de ventas semanales y comparativas anuales
          </p>
        </div>
        <Select value={selectedYear} onValueChange={setSelectedYear}>
          <SelectTrigger className="w-[120px]">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="2025">2025</SelectItem>
            <SelectItem value="2024">2024</SelectItem>
            <SelectItem value="2023">2023</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Summary Stats */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Venta Anterior (Anual)</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">${(totalPreviousSales / 1000000).toFixed(2)}M</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Venta Actual (Anual)</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">${(totalCurrentSales / 1000000).toFixed(2)}M</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Diferencia $</CardTitle>
          </CardHeader>
          <CardContent>
            <div className={`text-2xl font-bold ${totalDiff >= 0 ? 'text-green-600' : 'text-red-600'}`}>
              {totalDiff >= 0 ? '+' : ''}{(totalDiff / 1000000).toFixed(2)}M
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Diferencia %</CardTitle>
          </CardHeader>
          <CardContent>
            <div className={`flex items-center gap-2 text-2xl font-bold ${parseFloat(totalDiffPercent) >= 0 ? 'text-green-600' : 'text-red-600'}`}>
              {parseFloat(totalDiffPercent) >= 0 ? <TrendingUp className="h-5 w-5" /> : <TrendingDown className="h-5 w-5" />}
              {totalDiffPercent}%
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Weeks Table */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Calendar className="h-5 w-5" />
            Detalle por Semana
          </CardTitle>
          <CardDescription>
            Comparativa de ventas semana a semana
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="rounded-md border max-h-[600px] overflow-auto">
            <Table>
              <TableHeader className="sticky top-0 bg-background">
                <TableRow>
                  <TableHead className="w-[80px]">Semana</TableHead>
                  <TableHead>Fecha Inicio</TableHead>
                  <TableHead>Fecha Fin</TableHead>
                  <TableHead className="text-right">Venta Anterior</TableHead>
                  <TableHead className="text-right">Venta Actual</TableHead>
                  <TableHead className="text-right">Diferencia $</TableHead>
                  <TableHead className="text-right">Diferencia %</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {weeksData.map((week) => (
                  <TableRow key={week.weekNumber} className="hover:bg-muted/50">
                    <TableCell>
                      <Badge variant="outline">Sem {week.weekNumber}</Badge>
                    </TableCell>
                    <TableCell>{week.startDate}</TableCell>
                    <TableCell>{week.endDate}</TableCell>
                    <TableCell className="text-right font-mono">
                      ${week.previousSales.toLocaleString()}
                    </TableCell>
                    <TableCell className="text-right font-mono">
                      ${week.currentSales.toLocaleString()}
                    </TableCell>
                    <TableCell className={`text-right font-mono ${week.salesDiffAmount >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                      {week.salesDiffAmount >= 0 ? '+' : ''}${week.salesDiffAmount.toLocaleString()}
                    </TableCell>
                    <TableCell className="text-right">
                      <Badge variant={week.salesDiffPercent >= 0 ? 'default' : 'destructive'}>
                        {week.salesDiffPercent >= 0 ? '+' : ''}{week.salesDiffPercent}%
                      </Badge>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
