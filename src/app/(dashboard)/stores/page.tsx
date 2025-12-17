'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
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
import { Building2, Search, Plus, Eye, Settings } from 'lucide-react'

// Demo data - 20 tiendas de ejemplo
const demoStores = Array.from({ length: 20 }, (_, i) => ({
  id: `store-${i + 1}`,
  code: String(i + 1).padStart(3, '0'),
  name: [
    'Centro Historico', 'Plaza Mayor', 'Mall del Sur', 'Terminal', 'Aeropuerto',
    'Zona Rosa', 'Centro Comercial', 'Plaza Norte', 'Mall Principal', 'Estacion Central',
    'Centro Financiero', 'Plaza Sur', 'Terminal Norte', 'Puerto', 'Zona Industrial',
    'Centro Universitario', 'Plaza Este', 'Mall Oeste', 'Estacion Sur', 'Centro Medico'
  ][i % 20],
  region: ['Norte', 'Sur', 'Centro', 'Este', 'Oeste'][i % 5],
  city: ['Ciudad A', 'Ciudad B', 'Ciudad C', 'Ciudad D', 'Ciudad E'][i % 5],
  active: i !== 5, // Store 006 is inactive
  employees: Math.floor(Math.random() * 20) + 8,
  weeklyHours: Math.floor(Math.random() * 100) + 250,
  compliance: Math.floor(Math.random() * 15) + 85,
}))

const regions = ['Todas', 'Norte', 'Sur', 'Centro', 'Este', 'Oeste']

export default function StoresPage() {
  const [search, setSearch] = useState('')
  const [regionFilter, setRegionFilter] = useState('Todas')

  const filteredStores = demoStores.filter((store) => {
    const matchesSearch =
      store.code.toLowerCase().includes(search.toLowerCase()) ||
      store.name.toLowerCase().includes(search.toLowerCase())
    const matchesRegion = regionFilter === 'Todas' || store.region === regionFilter
    return matchesSearch && matchesRegion
  })

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold tracking-tight">Tiendas</h2>
          <p className="text-muted-foreground">
            Gestiona las 500 tiendas del sistema
          </p>
        </div>
        <Button>
          <Plus className="mr-2 h-4 w-4" />
          Nueva Tienda
        </Button>
      </div>

      {/* Stats */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Tiendas</CardTitle>
            <Building2 className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">500</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Activas</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">485</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Inactivas</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-red-600">15</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Regiones</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">5</div>
          </CardContent>
        </Card>
      </div>

      {/* Filters */}
      <Card>
        <CardHeader>
          <CardTitle>Lista de Tiendas</CardTitle>
          <CardDescription>
            Busca y filtra tiendas por codigo, nombre o region
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="mb-4 flex gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Buscar por codigo o nombre..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="pl-8"
              />
            </div>
            <Select value={regionFilter} onValueChange={setRegionFilter}>
              <SelectTrigger className="w-[180px]">
                <SelectValue placeholder="Region" />
              </SelectTrigger>
              <SelectContent>
                {regions.map((region) => (
                  <SelectItem key={region} value={region}>
                    {region}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="rounded-md border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Codigo</TableHead>
                  <TableHead>Nombre</TableHead>
                  <TableHead>Region</TableHead>
                  <TableHead>Ciudad</TableHead>
                  <TableHead className="text-center">Empleados</TableHead>
                  <TableHead className="text-center">Hrs/Sem</TableHead>
                  <TableHead className="text-center">Cumplimiento</TableHead>
                  <TableHead className="text-center">Estado</TableHead>
                  <TableHead className="text-right">Acciones</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredStores.map((store) => (
                  <TableRow key={store.id}>
                    <TableCell className="font-mono font-medium">
                      {store.code}
                    </TableCell>
                    <TableCell>{store.name}</TableCell>
                    <TableCell>{store.region}</TableCell>
                    <TableCell>{store.city}</TableCell>
                    <TableCell className="text-center">{store.employees}</TableCell>
                    <TableCell className="text-center">{store.weeklyHours}</TableCell>
                    <TableCell className="text-center">
                      <Badge
                        variant={store.compliance >= 95 ? 'default' : store.compliance >= 85 ? 'secondary' : 'destructive'}
                      >
                        {store.compliance}%
                      </Badge>
                    </TableCell>
                    <TableCell className="text-center">
                      <Badge variant={store.active ? 'default' : 'destructive'}>
                        {store.active ? 'Activa' : 'Inactiva'}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right">
                      <div className="flex justify-end gap-2">
                        <Button variant="ghost" size="icon" asChild>
                          <Link href={`/stores/${store.id}`}>
                            <Eye className="h-4 w-4" />
                          </Link>
                        </Button>
                        <Button variant="ghost" size="icon">
                          <Settings className="h-4 w-4" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>

          <div className="mt-4 flex items-center justify-between text-sm text-muted-foreground">
            <span>Mostrando {filteredStores.length} de {demoStores.length} tiendas</span>
            <div className="flex gap-2">
              <Button variant="outline" size="sm" disabled>
                Anterior
              </Button>
              <Button variant="outline" size="sm">
                Siguiente
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
