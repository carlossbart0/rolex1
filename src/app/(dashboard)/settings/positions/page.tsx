'use client'

import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Badge } from '@/components/ui/badge'
import { Switch } from '@/components/ui/switch'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog'
import { Briefcase, DollarSign, Clock, Plus, Pencil, Trash2, Save } from 'lucide-react'

interface Position {
  id: string
  name: string
  code: string
  baseSalary: number
  weeklyHours: number
  countsAsLabor: boolean
  active: boolean
}

const initialPositions: Position[] = [
  { id: '1', name: 'Gerente', code: 'GER', baseSalary: 2500, weeklyHours: 48, countsAsLabor: true, active: true },
  { id: '2', name: 'Sub Gerente', code: 'SUB', baseSalary: 1800, weeklyHours: 48, countsAsLabor: true, active: true },
  { id: '3', name: 'Entrenador', code: 'ENT', baseSalary: 1200, weeklyHours: 40, countsAsLabor: true, active: true },
  { id: '4', name: 'Asociado 40h', code: 'ASO40', baseSalary: 800, weeklyHours: 40, countsAsLabor: true, active: true },
  { id: '5', name: 'Asociado 30h', code: 'ASO30', baseSalary: 600, weeklyHours: 30, countsAsLabor: true, active: true },
  { id: '6', name: 'Asociado 20h', code: 'ASO20', baseSalary: 400, weeklyHours: 20, countsAsLabor: true, active: true },
  { id: '7', name: 'PCD', code: 'PCD', baseSalary: 400, weeklyHours: 20, countsAsLabor: true, active: true },
  { id: '8', name: 'Motorizado', code: 'MOT', baseSalary: 400, weeklyHours: 0, countsAsLabor: false, active: true },
  { id: '9', name: 'Guardia', code: 'GUA', baseSalary: 500, weeklyHours: 0, countsAsLabor: false, active: true },
]

export default function PositionsPage() {
  const [positions, setPositions] = useState<Position[]>(initialPositions)
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false)
  const [editingPosition, setEditingPosition] = useState<Position | null>(null)
  const [hasChanges, setHasChanges] = useState(false)

  // Form state
  const [formData, setFormData] = useState({
    name: '',
    code: '',
    baseSalary: 0,
    weeklyHours: 0,
    countsAsLabor: true,
  })

  const resetForm = () => {
    setFormData({
      name: '',
      code: '',
      baseSalary: 0,
      weeklyHours: 0,
      countsAsLabor: true,
    })
  }

  const handleAddPosition = () => {
    const newPosition: Position = {
      id: String(positions.length + 1),
      name: formData.name,
      code: formData.code.toUpperCase(),
      baseSalary: formData.baseSalary,
      weeklyHours: formData.weeklyHours,
      countsAsLabor: formData.countsAsLabor,
      active: true,
    }

    setPositions([...positions, newPosition])
    setIsAddDialogOpen(false)
    setHasChanges(true)
    resetForm()
  }

  const handleEditPosition = () => {
    if (!editingPosition) return

    setPositions(
      positions.map((pos) =>
        pos.id === editingPosition.id
          ? {
              ...pos,
              name: formData.name,
              code: formData.code.toUpperCase(),
              baseSalary: formData.baseSalary,
              weeklyHours: formData.weeklyHours,
              countsAsLabor: formData.countsAsLabor,
            }
          : pos
      )
    )
    setEditingPosition(null)
    setHasChanges(true)
    resetForm()
  }

  const handleDeletePosition = (id: string) => {
    setPositions(positions.filter((pos) => pos.id !== id))
    setHasChanges(true)
  }

  const handleToggleActive = (id: string) => {
    setPositions(
      positions.map((pos) =>
        pos.id === id ? { ...pos, active: !pos.active } : pos
      )
    )
    setHasChanges(true)
  }

  const openEditDialog = (position: Position) => {
    setFormData({
      name: position.name,
      code: position.code,
      baseSalary: position.baseSalary,
      weeklyHours: position.weeklyHours,
      countsAsLabor: position.countsAsLabor,
    })
    setEditingPosition(position)
  }

  const handleSaveChanges = () => {
    // In a real app, this would save to the database
    setHasChanges(false)
    // Show success toast
  }

  // Calculate totals
  const totalBaseSalary = positions
    .filter((p) => p.active)
    .reduce((sum, p) => sum + p.baseSalary, 0)

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold tracking-tight">Cargos y Salarios</h2>
          <p className="text-muted-foreground">
            Configuracion de cargos, horas contratadas y salarios base
          </p>
        </div>
        <div className="flex gap-2">
          {hasChanges && (
            <Button onClick={handleSaveChanges}>
              <Save className="h-4 w-4 mr-2" />
              Guardar Cambios
            </Button>
          )}
          <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
            <DialogTrigger asChild>
              <Button variant="outline">
                <Plus className="h-4 w-4 mr-2" />
                Agregar Cargo
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Agregar Cargo</DialogTitle>
                <DialogDescription>
                  Configure un nuevo cargo para la nomina
                </DialogDescription>
              </DialogHeader>
              <div className="space-y-4 py-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="name">Nombre del Cargo</Label>
                    <Input
                      id="name"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="Ej: Supervisor"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="code">Codigo</Label>
                    <Input
                      id="code"
                      value={formData.code}
                      onChange={(e) => setFormData({ ...formData, code: e.target.value })}
                      placeholder="Ej: SUP"
                      maxLength={6}
                    />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="salary">Salario Base (Mes)</Label>
                    <Input
                      id="salary"
                      type="number"
                      value={formData.baseSalary}
                      onChange={(e) => setFormData({ ...formData, baseSalary: parseFloat(e.target.value) || 0 })}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="hours">Horas Semanales</Label>
                    <Input
                      id="hours"
                      type="number"
                      value={formData.weeklyHours}
                      onChange={(e) => setFormData({ ...formData, weeklyHours: parseInt(e.target.value) || 0 })}
                    />
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <Switch
                    id="countsAsLabor"
                    checked={formData.countsAsLabor}
                    onCheckedChange={(checked) => setFormData({ ...formData, countsAsLabor: checked })}
                  />
                  <Label htmlFor="countsAsLabor">Suma a Horas Hombre</Label>
                </div>
                <p className="text-xs text-muted-foreground">
                  Desactiva esta opcion para cargos como Motorizado o Guardia que no suman a las horas hombre de operacion.
                </p>
              </div>
              <DialogFooter>
                <Button variant="outline" onClick={() => setIsAddDialogOpen(false)}>
                  Cancelar
                </Button>
                <Button onClick={handleAddPosition}>Guardar</Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      {/* Stats */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Cargos</CardTitle>
            <Briefcase className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{positions.length}</div>
            <p className="text-xs text-muted-foreground">
              {positions.filter((p) => p.active).length} activos
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Suman Hrs Hombre</CardTitle>
            <Clock className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {positions.filter((p) => p.countsAsLabor && p.active).length}
            </div>
            <p className="text-xs text-muted-foreground">Cargos operativos</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">No Suman Hrs</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {positions.filter((p) => !p.countsAsLabor && p.active).length}
            </div>
            <p className="text-xs text-muted-foreground">Cargos soporte</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Salario Base Total</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">${totalBaseSalary.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">Suma de salarios base</p>
          </CardContent>
        </Card>
      </div>

      {/* Positions Table */}
      <Card>
        <CardHeader>
          <CardTitle>Lista de Cargos</CardTitle>
          <CardDescription>
            Administra los cargos disponibles para la asignacion de personal
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="rounded-md border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Codigo</TableHead>
                  <TableHead>Nombre</TableHead>
                  <TableHead className="text-right">Salario Base</TableHead>
                  <TableHead className="text-center">Hrs/Semana</TableHead>
                  <TableHead className="text-center">Suma Hrs Hombre</TableHead>
                  <TableHead className="text-center">Estado</TableHead>
                  <TableHead className="w-[100px]"></TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {positions.map((position) => (
                  <TableRow key={position.id} className={!position.active ? 'opacity-50' : ''}>
                    <TableCell>
                      <Badge variant="outline" className="font-mono">
                        {position.code}
                      </Badge>
                    </TableCell>
                    <TableCell className="font-medium">{position.name}</TableCell>
                    <TableCell className="text-right font-mono">
                      ${position.baseSalary.toLocaleString()}
                    </TableCell>
                    <TableCell className="text-center font-mono">
                      {position.weeklyHours > 0 ? position.weeklyHours : '-'}
                    </TableCell>
                    <TableCell className="text-center">
                      {position.countsAsLabor ? (
                        <Badge variant="default">Si</Badge>
                      ) : (
                        <Badge variant="secondary">No</Badge>
                      )}
                    </TableCell>
                    <TableCell className="text-center">
                      <Switch
                        checked={position.active}
                        onCheckedChange={() => handleToggleActive(position.id)}
                      />
                    </TableCell>
                    <TableCell>
                      <div className="flex gap-1">
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => openEditDialog(position)}
                        >
                          <Pencil className="h-4 w-4" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="icon"
                          className="text-destructive"
                          onClick={() => handleDeletePosition(position.id)}
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>

      {/* Edit Dialog */}
      <Dialog open={!!editingPosition} onOpenChange={() => setEditingPosition(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Editar Cargo</DialogTitle>
            <DialogDescription>
              Modifique la configuracion del cargo
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="edit-name">Nombre del Cargo</Label>
                <Input
                  id="edit-name"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="edit-code">Codigo</Label>
                <Input
                  id="edit-code"
                  value={formData.code}
                  onChange={(e) => setFormData({ ...formData, code: e.target.value })}
                  maxLength={6}
                />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="edit-salary">Salario Base (Mes)</Label>
                <Input
                  id="edit-salary"
                  type="number"
                  value={formData.baseSalary}
                  onChange={(e) => setFormData({ ...formData, baseSalary: parseFloat(e.target.value) || 0 })}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="edit-hours">Horas Semanales</Label>
                <Input
                  id="edit-hours"
                  type="number"
                  value={formData.weeklyHours}
                  onChange={(e) => setFormData({ ...formData, weeklyHours: parseInt(e.target.value) || 0 })}
                />
              </div>
            </div>
            <div className="flex items-center space-x-2">
              <Switch
                id="edit-countsAsLabor"
                checked={formData.countsAsLabor}
                onCheckedChange={(checked) => setFormData({ ...formData, countsAsLabor: checked })}
              />
              <Label htmlFor="edit-countsAsLabor">Suma a Horas Hombre</Label>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setEditingPosition(null)}>
              Cancelar
            </Button>
            <Button onClick={handleEditPosition}>Guardar</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
