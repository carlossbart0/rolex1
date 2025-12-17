'use client'

import { useState, useMemo } from 'react'
import { useParams } from 'next/navigation'
import Link from 'next/link'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Badge } from '@/components/ui/badge'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { ArrowLeft, DollarSign, Users, CheckCircle, XCircle, Calculator } from 'lucide-react'

interface StaffAssignment {
  managers: number
  subManagers: number
  trainers: number
  associates40h: number
  associates30h: number
  associates20h: number
  pcd: number
  drivers: number
  guards: number
}

const positions = [
  { key: 'managers', name: 'Gerente', code: 'GER', hours: 48, salary: 2500, countsAsLabor: true },
  { key: 'subManagers', name: 'Sub Gerente', code: 'SUB', hours: 48, salary: 1800, countsAsLabor: true },
  { key: 'trainers', name: 'Entrenador', code: 'ENT', hours: 40, salary: 1200, countsAsLabor: true },
  { key: 'associates40h', name: 'Asociado 40h', code: 'ASO40', hours: 40, salary: 800, countsAsLabor: true },
  { key: 'associates30h', name: 'Asociado 30h', code: 'ASO30', hours: 30, salary: 600, countsAsLabor: true },
  { key: 'associates20h', name: 'Asociado 20h', code: 'ASO20', hours: 20, salary: 400, countsAsLabor: true },
  { key: 'pcd', name: 'PCD', code: 'PCD', hours: 20, salary: 400, countsAsLabor: true },
  { key: 'drivers', name: 'Motorizado', code: 'MOT', hours: 0, salary: 400, countsAsLabor: false },
  { key: 'guards', name: 'Guardia', code: 'GUA', hours: 0, salary: 500, countsAsLabor: false },
]

export default function PayrollPage() {
  const params = useParams()

  // Store data
  const idealWeeklyHours = 297.5
  const projectedWeeklySales = 140000
  const projectedMonthlySales = projectedWeeklySales * 4

  // Staff assignment state
  const [staff, setStaff] = useState<StaffAssignment>({
    managers: 1,
    subManagers: 2,
    trainers: 1,
    associates40h: 2,
    associates30h: 1,
    associates20h: 0,
    pcd: 1,
    drivers: 2,
    guards: 1,
  })

  // Calculate payroll
  const payrollCalc = useMemo(() => {
    let totalHours = 0
    let totalPayroll = 0
    const breakdown: Array<{
      name: string
      code: string
      quantity: number
      hoursPerWeek: number
      totalHours: number
      monthlySalary: number
      countsAsLabor: boolean
    }> = []

    positions.forEach((pos) => {
      const quantity = staff[pos.key as keyof StaffAssignment]
      if (quantity > 0) {
        const totalPosHours = pos.hours * quantity
        const totalPosSalary = pos.salary * quantity

        if (pos.countsAsLabor) {
          totalHours += totalPosHours
        }
        totalPayroll += totalPosSalary

        breakdown.push({
          name: pos.name,
          code: pos.code,
          quantity,
          hoursPerWeek: pos.hours,
          totalHours: totalPosHours,
          monthlySalary: totalPosSalary,
          countsAsLabor: pos.countsAsLabor,
        })
      }
    })

    const hoursDifference = totalHours - idealWeeklyHours
    const meetsIdealHours = totalHours >= idealWeeklyHours
    const payrollPercent = (totalPayroll / projectedMonthlySales) * 100

    return {
      totalHours,
      totalPayroll,
      hoursDifference,
      meetsIdealHours,
      payrollPercent,
      breakdown,
    }
  }, [staff])

  const updateStaff = (key: keyof StaffAssignment, value: number) => {
    setStaff((prev) => ({ ...prev, [key]: Math.max(0, value) }))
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
          <h2 className="text-3xl font-bold tracking-tight">Nomina Express</h2>
          <p className="text-muted-foreground">
            Calculadora de nomina y asignacion de personal
          </p>
        </div>
      </div>

      {/* Target Info */}
      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Horas Ideal Semana</CardTitle>
            <Calculator className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{idealWeeklyHours} hrs</div>
            <p className="text-xs text-muted-foreground">Calculado por TPHH</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Proyeccion Ventas Semana</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">${projectedWeeklySales.toLocaleString()}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Proyeccion Ventas Mes</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">${projectedMonthlySales.toLocaleString()}</div>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Staff Assignment */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Users className="h-5 w-5" />
              Asignacion de Personal
            </CardTitle>
            <CardDescription>
              Ajusta la cantidad de personal por cargo
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {positions.map((pos) => (
                <div key={pos.key} className="flex items-center justify-between">
                  <div className="flex-1">
                    <Label className="text-sm font-medium">{pos.name}</Label>
                    <p className="text-xs text-muted-foreground">
                      {pos.countsAsLabor ? `${pos.hours} hrs/sem` : 'No suma horas'} | ${pos.salary}/mes
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <Button
                      variant="outline"
                      size="icon"
                      className="h-8 w-8"
                      onClick={() => updateStaff(pos.key as keyof StaffAssignment, staff[pos.key as keyof StaffAssignment] - 1)}
                    >
                      -
                    </Button>
                    <Input
                      type="number"
                      value={staff[pos.key as keyof StaffAssignment]}
                      onChange={(e) => updateStaff(pos.key as keyof StaffAssignment, parseInt(e.target.value) || 0)}
                      className="w-16 text-center"
                    />
                    <Button
                      variant="outline"
                      size="icon"
                      className="h-8 w-8"
                      onClick={() => updateStaff(pos.key as keyof StaffAssignment, staff[pos.key as keyof StaffAssignment] + 1)}
                    >
                      +
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Results */}
        <div className="space-y-6">
          {/* Status Card */}
          <Card className={payrollCalc.meetsIdealHours ? 'border-green-500 bg-green-50/50' : 'border-red-500 bg-red-50/50'}>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                {payrollCalc.meetsIdealHours ? (
                  <CheckCircle className="h-5 w-5 text-green-600" />
                ) : (
                  <XCircle className="h-5 w-5 text-red-600" />
                )}
                {payrollCalc.meetsIdealHours ? 'Cumple con Horas Ideales' : 'No Cumple con Horas Ideales'}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-muted-foreground">Horas Asignadas</p>
                  <p className="text-2xl font-bold">{payrollCalc.totalHours} hrs</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Diferencia</p>
                  <p className={`text-2xl font-bold ${payrollCalc.hoursDifference >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                    {payrollCalc.hoursDifference >= 0 ? '+' : ''}{payrollCalc.hoursDifference.toFixed(1)} hrs
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Payroll Summary */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <DollarSign className="h-5 w-5" />
                Resumen Nomina
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex justify-between items-center pb-2 border-b">
                  <span className="text-muted-foreground">Nomina Mensual</span>
                  <span className="text-2xl font-bold">${payrollCalc.totalPayroll.toLocaleString()}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-muted-foreground">% de Ventas</span>
                  <Badge variant={payrollCalc.payrollPercent <= 2.5 ? 'default' : payrollCalc.payrollPercent <= 3 ? 'secondary' : 'destructive'}>
                    {payrollCalc.payrollPercent.toFixed(2)}%
                  </Badge>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Breakdown Table */}
      <Card>
        <CardHeader>
          <CardTitle>Desglose de Nomina</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="rounded-md border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Cargo</TableHead>
                  <TableHead>Codigo</TableHead>
                  <TableHead className="text-center">Cantidad</TableHead>
                  <TableHead className="text-right">Hrs/Sem</TableHead>
                  <TableHead className="text-right">Total Hrs</TableHead>
                  <TableHead className="text-right">Salario Mes</TableHead>
                  <TableHead className="text-center">Suma Horas</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {payrollCalc.breakdown.map((item) => (
                  <TableRow key={item.code}>
                    <TableCell className="font-medium">{item.name}</TableCell>
                    <TableCell>
                      <Badge variant="outline">{item.code}</Badge>
                    </TableCell>
                    <TableCell className="text-center">{item.quantity}</TableCell>
                    <TableCell className="text-right">{item.hoursPerWeek}</TableCell>
                    <TableCell className="text-right font-mono">
                      {item.countsAsLabor ? item.totalHours : '-'}
                    </TableCell>
                    <TableCell className="text-right font-mono">
                      ${item.monthlySalary.toLocaleString()}
                    </TableCell>
                    <TableCell className="text-center">
                      {item.countsAsLabor ? (
                        <Badge variant="default">Si</Badge>
                      ) : (
                        <Badge variant="secondary">No</Badge>
                      )}
                    </TableCell>
                  </TableRow>
                ))}
                <TableRow className="bg-muted/50 font-bold">
                  <TableCell colSpan={4}>TOTAL</TableCell>
                  <TableCell className="text-right font-mono">{payrollCalc.totalHours}</TableCell>
                  <TableCell className="text-right font-mono">${payrollCalc.totalPayroll.toLocaleString()}</TableCell>
                  <TableCell></TableCell>
                </TableRow>
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
