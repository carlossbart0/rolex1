'use client'

import { useState } from 'react'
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
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { ArrowLeft, Plus, Users, MoreHorizontal, Pencil, Trash2, Search } from 'lucide-react'

interface Employee {
  id: string
  code: string
  firstName: string
  lastName: string
  position: string
  positionCode: string
  contractType: string
  contractHours: number
  active: boolean
  startDate: string
}

const positions = [
  { id: '1', name: 'Gerente', code: 'GER', hours: 48 },
  { id: '2', name: 'Sub Gerente', code: 'SUB', hours: 48 },
  { id: '3', name: 'Entrenador', code: 'ENT', hours: 40 },
  { id: '4', name: 'Asociado 40h', code: 'ASO40', hours: 40 },
  { id: '5', name: 'Asociado 30h', code: 'ASO30', hours: 30 },
  { id: '6', name: 'Asociado 20h', code: 'ASO20', hours: 20 },
  { id: '7', name: 'PCD', code: 'PCD', hours: 20 },
  { id: '8', name: 'Motorizado', code: 'MOT', hours: 0 },
  { id: '9', name: 'Guardia', code: 'GUA', hours: 0 },
]

// Demo employees
const initialEmployees: Employee[] = [
  { id: '1', code: 'E001', firstName: 'Juan', lastName: 'Garcia', position: 'Gerente', positionCode: 'GER', contractType: '48h', contractHours: 48, active: true, startDate: '2020-01-15' },
  { id: '2', code: 'E002', firstName: 'Maria', lastName: 'Lopez', position: 'Sub Gerente', positionCode: 'SUB', contractType: '48h', contractHours: 48, active: true, startDate: '2021-03-20' },
  { id: '3', code: 'E003', firstName: 'Pedro', lastName: 'Martinez', position: 'Sub Gerente', positionCode: 'SUB', contractType: '48h', contractHours: 48, active: true, startDate: '2021-06-01' },
  { id: '4', code: 'E004', firstName: 'Ana', lastName: 'Rodriguez', position: 'Entrenador', positionCode: 'ENT', contractType: '40h', contractHours: 40, active: true, startDate: '2022-01-10' },
  { id: '5', code: 'E005', firstName: 'Carlos', lastName: 'Sanchez', position: 'Asociado 40h', positionCode: 'ASO40', contractType: '40h', contractHours: 40, active: true, startDate: '2022-05-15' },
  { id: '6', code: 'E006', firstName: 'Laura', lastName: 'Gomez', position: 'Asociado 40h', positionCode: 'ASO40', contractType: '40h', contractHours: 40, active: true, startDate: '2022-08-01' },
  { id: '7', code: 'E007', firstName: 'Roberto', lastName: 'Diaz', position: 'Asociado 30h', positionCode: 'ASO30', contractType: '30h', contractHours: 30, active: true, startDate: '2023-02-14' },
  { id: '8', code: 'E008', firstName: 'Sofia', lastName: 'Hernandez', position: 'PCD', positionCode: 'PCD', contractType: '20h', contractHours: 20, active: true, startDate: '2023-06-01' },
  { id: '9', code: 'E009', firstName: 'Miguel', lastName: 'Torres', position: 'Motorizado', positionCode: 'MOT', contractType: 'Variable', contractHours: 0, active: true, startDate: '2023-01-20' },
  { id: '10', code: 'E010', firstName: 'Fernando', lastName: 'Castillo', position: 'Motorizado', positionCode: 'MOT', contractType: 'Variable', contractHours: 0, active: true, startDate: '2023-03-15' },
  { id: '11', code: 'E011', firstName: 'Jose', lastName: 'Ramirez', position: 'Guardia', positionCode: 'GUA', contractType: 'Variable', contractHours: 0, active: true, startDate: '2022-11-01' },
]

export default function EmployeesPage() {
  const params = useParams()
  const [employees, setEmployees] = useState<Employee[]>(initialEmployees)
  const [searchTerm, setSearchTerm] = useState('')
  const [filterPosition, setFilterPosition] = useState('all')
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false)
  const [editingEmployee, setEditingEmployee] = useState<Employee | null>(null)

  // Form state
  const [formData, setFormData] = useState({
    code: '',
    firstName: '',
    lastName: '',
    positionId: '',
    startDate: new Date().toISOString().split('T')[0],
  })

  // Filter employees
  const filteredEmployees = employees.filter((emp) => {
    const matchesSearch =
      emp.firstName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      emp.lastName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      emp.code.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesPosition = filterPosition === 'all' || emp.positionCode === filterPosition
    return matchesSearch && matchesPosition
  })

  // Calculate stats
  const totalHours = employees
    .filter((e) => e.active)
    .reduce((sum, e) => sum + e.contractHours, 0)

  const positionCounts = employees.reduce((acc, emp) => {
    acc[emp.positionCode] = (acc[emp.positionCode] || 0) + 1
    return acc
  }, {} as Record<string, number>)

  const resetForm = () => {
    setFormData({
      code: '',
      firstName: '',
      lastName: '',
      positionId: '',
      startDate: new Date().toISOString().split('T')[0],
    })
  }

  const handleAddEmployee = () => {
    const position = positions.find((p) => p.id === formData.positionId)
    if (!position) return

    const newEmployee: Employee = {
      id: String(employees.length + 1),
      code: formData.code,
      firstName: formData.firstName,
      lastName: formData.lastName,
      position: position.name,
      positionCode: position.code,
      contractType: position.hours > 0 ? `${position.hours}h` : 'Variable',
      contractHours: position.hours,
      active: true,
      startDate: formData.startDate,
    }

    setEmployees([...employees, newEmployee])
    setIsAddDialogOpen(false)
    resetForm()
  }

  const handleEditEmployee = () => {
    if (!editingEmployee) return

    const position = positions.find((p) => p.id === formData.positionId)
    if (!position) return

    setEmployees(
      employees.map((emp) =>
        emp.id === editingEmployee.id
          ? {
              ...emp,
              code: formData.code,
              firstName: formData.firstName,
              lastName: formData.lastName,
              position: position.name,
              positionCode: position.code,
              contractType: position.hours > 0 ? `${position.hours}h` : 'Variable',
              contractHours: position.hours,
              startDate: formData.startDate,
            }
          : emp
      )
    )
    setEditingEmployee(null)
    resetForm()
  }

  const handleDeleteEmployee = (id: string) => {
    setEmployees(employees.filter((emp) => emp.id !== id))
  }

  const openEditDialog = (employee: Employee) => {
    const position = positions.find((p) => p.code === employee.positionCode)
    setFormData({
      code: employee.code,
      firstName: employee.firstName,
      lastName: employee.lastName,
      positionId: position?.id || '',
      startDate: employee.startDate,
    })
    setEditingEmployee(employee)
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
          <h2 className="text-3xl font-bold tracking-tight">Empleados</h2>
          <p className="text-muted-foreground">
            Gestion del personal asignado a esta tienda
          </p>
        </div>
        <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
          <DialogTrigger asChild>
            <Button>
              <Plus className="h-4 w-4 mr-2" />
              Agregar Empleado
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Agregar Empleado</DialogTitle>
              <DialogDescription>
                Ingrese los datos del nuevo empleado
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-4 py-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="code">Codigo</Label>
                  <Input
                    id="code"
                    value={formData.code}
                    onChange={(e) => setFormData({ ...formData, code: e.target.value })}
                    placeholder="E012"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="startDate">Fecha Ingreso</Label>
                  <Input
                    id="startDate"
                    type="date"
                    value={formData.startDate}
                    onChange={(e) => setFormData({ ...formData, startDate: e.target.value })}
                  />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="firstName">Nombre</Label>
                  <Input
                    id="firstName"
                    value={formData.firstName}
                    onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="lastName">Apellido</Label>
                  <Input
                    id="lastName"
                    value={formData.lastName}
                    onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
                  />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="position">Cargo</Label>
                <Select
                  value={formData.positionId}
                  onValueChange={(value) => setFormData({ ...formData, positionId: value })}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Seleccionar cargo" />
                  </SelectTrigger>
                  <SelectContent>
                    {positions.map((pos) => (
                      <SelectItem key={pos.id} value={pos.id}>
                        {pos.name} ({pos.hours > 0 ? `${pos.hours}h` : 'Variable'})
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setIsAddDialogOpen(false)}>
                Cancelar
              </Button>
              <Button onClick={handleAddEmployee}>Guardar</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      {/* Stats */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Empleados</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{employees.length}</div>
            <p className="text-xs text-muted-foreground">
              {employees.filter((e) => e.active).length} activos
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Hrs/Semana</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalHours} hrs</div>
            <p className="text-xs text-muted-foreground">Horas contratadas</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Gerencia</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {(positionCounts['GER'] || 0) + (positionCounts['SUB'] || 0)}
            </div>
            <p className="text-xs text-muted-foreground">
              {positionCounts['GER'] || 0} GER + {positionCounts['SUB'] || 0} SUB
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Operacion</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {(positionCounts['ENT'] || 0) +
                (positionCounts['ASO40'] || 0) +
                (positionCounts['ASO30'] || 0) +
                (positionCounts['ASO20'] || 0) +
                (positionCounts['PCD'] || 0)}
            </div>
            <p className="text-xs text-muted-foreground">
              Entrenadores y asociados
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Filters */}
      <div className="flex gap-4">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Buscar por nombre o codigo..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-9"
          />
        </div>
        <Select value={filterPosition} onValueChange={setFilterPosition}>
          <SelectTrigger className="w-[180px]">
            <SelectValue placeholder="Filtrar por cargo" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Todos los cargos</SelectItem>
            {positions.map((pos) => (
              <SelectItem key={pos.code} value={pos.code}>
                {pos.name}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {/* Employees Table */}
      <Card>
        <CardHeader>
          <CardTitle>Lista de Empleados</CardTitle>
          <CardDescription>
            {filteredEmployees.length} empleados encontrados
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="rounded-md border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Codigo</TableHead>
                  <TableHead>Nombre</TableHead>
                  <TableHead>Cargo</TableHead>
                  <TableHead className="text-center">Hrs/Sem</TableHead>
                  <TableHead>Ingreso</TableHead>
                  <TableHead className="text-center">Estado</TableHead>
                  <TableHead className="w-[60px]"></TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredEmployees.map((employee) => (
                  <TableRow key={employee.id}>
                    <TableCell className="font-mono font-medium">
                      {employee.code}
                    </TableCell>
                    <TableCell>
                      {employee.firstName} {employee.lastName}
                    </TableCell>
                    <TableCell>
                      <Badge variant="outline">{employee.positionCode}</Badge>
                      <span className="ml-2 text-sm text-muted-foreground">
                        {employee.position}
                      </span>
                    </TableCell>
                    <TableCell className="text-center font-mono">
                      {employee.contractHours > 0 ? employee.contractHours : '-'}
                    </TableCell>
                    <TableCell>{employee.startDate}</TableCell>
                    <TableCell className="text-center">
                      <Badge variant={employee.active ? 'default' : 'secondary'}>
                        {employee.active ? 'Activo' : 'Inactivo'}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="icon">
                            <MoreHorizontal className="h-4 w-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuItem onClick={() => openEditDialog(employee)}>
                            <Pencil className="h-4 w-4 mr-2" />
                            Editar
                          </DropdownMenuItem>
                          <DropdownMenuItem
                            className="text-destructive"
                            onClick={() => handleDeleteEmployee(employee.id)}
                          >
                            <Trash2 className="h-4 w-4 mr-2" />
                            Eliminar
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>

      {/* Edit Dialog */}
      <Dialog open={!!editingEmployee} onOpenChange={() => setEditingEmployee(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Editar Empleado</DialogTitle>
            <DialogDescription>
              Modifique los datos del empleado
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="edit-code">Codigo</Label>
                <Input
                  id="edit-code"
                  value={formData.code}
                  onChange={(e) => setFormData({ ...formData, code: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="edit-startDate">Fecha Ingreso</Label>
                <Input
                  id="edit-startDate"
                  type="date"
                  value={formData.startDate}
                  onChange={(e) => setFormData({ ...formData, startDate: e.target.value })}
                />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="edit-firstName">Nombre</Label>
                <Input
                  id="edit-firstName"
                  value={formData.firstName}
                  onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="edit-lastName">Apellido</Label>
                <Input
                  id="edit-lastName"
                  value={formData.lastName}
                  onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
                />
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="edit-position">Cargo</Label>
              <Select
                value={formData.positionId}
                onValueChange={(value) => setFormData({ ...formData, positionId: value })}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Seleccionar cargo" />
                </SelectTrigger>
                <SelectContent>
                  {positions.map((pos) => (
                    <SelectItem key={pos.id} value={pos.id}>
                      {pos.name} ({pos.hours > 0 ? `${pos.hours}h` : 'Variable'})
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setEditingEmployee(null)}>
              Cancelar
            </Button>
            <Button onClick={handleEditEmployee}>Guardar</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
