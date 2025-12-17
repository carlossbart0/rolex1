'use client'

import { useState } from 'react'
import { useParams } from 'next/navigation'
import Link from 'next/link'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Checkbox } from '@/components/ui/checkbox'
import { ArrowLeft, Calendar, Clock, User, Plus } from 'lucide-react'

const DAY_NAMES = ['Dom', 'Lun', 'Mar', 'Mie', 'Jue', 'Vie', 'Sab']
const DAY_DATES = ['15', '16', '17', '18', '19', '20', '21'] // Example dates

// Demo employees
const employees = [
  { id: '1', name: 'Juan Garcia', code: 'E001', position: 'Gerente', contractHours: 48 },
  { id: '2', name: 'Maria Lopez', code: 'E002', position: 'Sub Gerente', contractHours: 48 },
  { id: '3', name: 'Pedro Martinez', code: 'E003', position: 'Sub Gerente', contractHours: 48 },
  { id: '4', name: 'Ana Rodriguez', code: 'E004', position: 'Entrenador', contractHours: 40 },
  { id: '5', name: 'Carlos Sanchez', code: 'E005', position: 'Asociado 40h', contractHours: 40 },
  { id: '6', name: 'Laura Gomez', code: 'E006', position: 'Asociado 40h', contractHours: 40 },
  { id: '7', name: 'Roberto Diaz', code: 'E007', position: 'Asociado 30h', contractHours: 30 },
  { id: '8', name: 'Sofia Hernandez', code: 'E008', position: 'PCD', contractHours: 20 },
]

// Generate initial schedule
const generateSchedule = () => {
  const schedule: Record<string, Record<number, { start: string; end: string } | 'LIBRE'>> = {}

  employees.forEach((emp, empIndex) => {
    schedule[emp.id] = {}
    const daysOff = [
      (empIndex * 2) % 7,
      (empIndex * 2 + 1) % 7
    ]

    for (let day = 0; day < 7; day++) {
      if (daysOff.includes(day)) {
        schedule[emp.id][day] = 'LIBRE'
      } else {
        const shifts = [
          { start: '06:00', end: '14:00' },
          { start: '08:00', end: '16:00' },
          { start: '10:00', end: '18:00' },
          { start: '14:00', end: '22:00' },
        ]
        schedule[emp.id][day] = shifts[(empIndex + day) % 4]
      }
    }
  })

  return schedule
}

export default function SchedulePage() {
  const params = useParams()
  const [selectedWeek, setSelectedWeek] = useState('51')
  const [schedule, setSchedule] = useState(generateSchedule())
  const [editingCell, setEditingCell] = useState<{ empId: string; day: number } | null>(null)
  const [editStart, setEditStart] = useState('')
  const [editEnd, setEditEnd] = useState('')
  const [editIsDayOff, setEditIsDayOff] = useState(false)

  // Calculate totals
  const calculateTotals = () => {
    let totalHours = 0
    const employeeTotals: Record<string, { hours: number; daysOff: number }> = {}

    employees.forEach((emp) => {
      let empHours = 0
      let empDaysOff = 0

      for (let day = 0; day < 7; day++) {
        const shift = schedule[emp.id][day]
        if (shift === 'LIBRE') {
          empDaysOff++
        } else {
          const start = parseInt(shift.start.split(':')[0])
          const end = parseInt(shift.end.split(':')[0])
          empHours += end - start
        }
      }

      employeeTotals[emp.id] = { hours: empHours, daysOff: empDaysOff }
      totalHours += empHours
    })

    return { totalHours, employeeTotals }
  }

  const { totalHours, employeeTotals } = calculateTotals()
  const idealHours = 297.5

  const openEditDialog = (empId: string, day: number) => {
    const shift = schedule[empId][day]
    if (shift === 'LIBRE') {
      setEditStart('')
      setEditEnd('')
      setEditIsDayOff(true)
    } else {
      setEditStart(shift.start)
      setEditEnd(shift.end)
      setEditIsDayOff(false)
    }
    setEditingCell({ empId, day })
  }

  const saveEdit = () => {
    if (!editingCell) return

    const newSchedule = { ...schedule }
    if (editIsDayOff) {
      newSchedule[editingCell.empId][editingCell.day] = 'LIBRE'
    } else {
      newSchedule[editingCell.empId][editingCell.day] = { start: editStart, end: editEnd }
    }
    setSchedule(newSchedule)
    setEditingCell(null)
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
          <h2 className="text-3xl font-bold tracking-tight">Calendario de Horarios</h2>
          <p className="text-muted-foreground">
            Asignacion de turnos y dias libres por empleado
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

      {/* Summary Stats */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Empleados</CardTitle>
            <User className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{employees.length}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Hrs Programadas</CardTitle>
            <Clock className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalHours}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Hrs Ideales</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{idealHours}</div>
          </CardContent>
        </Card>
        <Card className={totalHours >= idealHours ? 'border-green-500' : 'border-red-500'}>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Diferencia</CardTitle>
          </CardHeader>
          <CardContent>
            <div className={`text-2xl font-bold ${totalHours >= idealHours ? 'text-green-600' : 'text-red-600'}`}>
              {totalHours >= idealHours ? '+' : ''}{(totalHours - idealHours).toFixed(1)}
            </div>
            <p className="text-xs text-muted-foreground">
              {((totalHours - idealHours) / idealHours * 100).toFixed(1)}%
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Schedule Grid */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Calendar className="h-5 w-5" />
            Semana {selectedWeek} - Diciembre 2025
          </CardTitle>
          <CardDescription>
            Haz clic en una celda para editar el horario. Cada empleado debe tener 2 dias libres.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full border-collapse">
              <thead>
                <tr className="bg-muted/50">
                  <th className="border p-2 text-left min-w-[200px]">Empleado</th>
                  {DAY_NAMES.map((day, index) => (
                    <th key={day} className="border p-2 text-center min-w-[100px]">
                      <div>{day}</div>
                      <div className="text-xs text-muted-foreground">{DAY_DATES[index]}/12</div>
                    </th>
                  ))}
                  <th className="border p-2 text-center min-w-[80px]">Total</th>
                  <th className="border p-2 text-center min-w-[60px]">Libres</th>
                </tr>
              </thead>
              <tbody>
                {employees.map((emp) => (
                  <tr key={emp.id} className="hover:bg-muted/30">
                    <td className="border p-2">
                      <div className="font-medium">{emp.name}</div>
                      <div className="text-xs text-muted-foreground">{emp.position}</div>
                    </td>
                    {[0, 1, 2, 3, 4, 5, 6].map((day) => {
                      const shift = schedule[emp.id][day]
                      const isOff = shift === 'LIBRE'

                      return (
                        <td
                          key={day}
                          className={`border p-1 text-center cursor-pointer hover:bg-primary/10 ${isOff ? 'bg-gray-100' : ''}`}
                          onClick={() => openEditDialog(emp.id, day)}
                        >
                          {isOff ? (
                            <Badge variant="secondary">LIBRE</Badge>
                          ) : (
                            <div className="text-sm font-mono">
                              {shift.start}-{shift.end}
                            </div>
                          )}
                        </td>
                      )
                    })}
                    <td className="border p-2 text-center font-bold">
                      {employeeTotals[emp.id]?.hours || 0}
                    </td>
                    <td className="border p-2 text-center">
                      <Badge variant={employeeTotals[emp.id]?.daysOff >= 2 ? 'default' : 'destructive'}>
                        {employeeTotals[emp.id]?.daysOff || 0}
                      </Badge>
                    </td>
                  </tr>
                ))}
              </tbody>
              <tfoot>
                <tr className="bg-muted font-bold">
                  <td className="border p-2">COBERTURA</td>
                  {[0, 1, 2, 3, 4, 5, 6].map((day) => {
                    const dayHours = employees.reduce((sum, emp) => {
                      const shift = schedule[emp.id][day]
                      if (shift === 'LIBRE') return sum
                      const start = parseInt(shift.start.split(':')[0])
                      const end = parseInt(shift.end.split(':')[0])
                      return sum + (end - start)
                    }, 0)
                    return (
                      <td key={day} className="border p-2 text-center">
                        {dayHours} hrs
                      </td>
                    )
                  })}
                  <td className="border p-2 text-center text-primary">
                    {totalHours}
                  </td>
                  <td className="border p-2"></td>
                </tr>
              </tfoot>
            </table>
          </div>
        </CardContent>
      </Card>

      {/* Edit Dialog */}
      <Dialog open={!!editingCell} onOpenChange={() => setEditingCell(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Editar Horario</DialogTitle>
            <DialogDescription>
              {editingCell && (
                <>
                  {employees.find(e => e.id === editingCell.empId)?.name} - {DAY_NAMES[editingCell.day]}
                </>
              )}
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="flex items-center space-x-2">
              <Checkbox
                id="dayOff"
                checked={editIsDayOff}
                onCheckedChange={(checked) => setEditIsDayOff(checked as boolean)}
              />
              <Label htmlFor="dayOff">Dia Libre</Label>
            </div>
            {!editIsDayOff && (
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="start">Hora Entrada</Label>
                  <Input
                    id="start"
                    type="time"
                    value={editStart}
                    onChange={(e) => setEditStart(e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="end">Hora Salida</Label>
                  <Input
                    id="end"
                    type="time"
                    value={editEnd}
                    onChange={(e) => setEditEnd(e.target.value)}
                  />
                </div>
              </div>
            )}
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setEditingCell(null)}>
              Cancelar
            </Button>
            <Button onClick={saveEdit}>Guardar</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
