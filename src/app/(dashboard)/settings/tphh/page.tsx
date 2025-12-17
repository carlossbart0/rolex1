'use client'

import { useState } from 'react'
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
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from '@/components/ui/tabs'
import { Clock, Settings, Store, Save, RotateCcw } from 'lucide-react'

interface TPHHConfig {
  id: string
  storeId: string
  storeName: string
  storeCode: string
  tphhBase: number
  openingHours: number
  closingHours: number
  isCustom: boolean
}

// Default global configuration
const defaultConfig = {
  tphhBase: 3,
  openingHours: 2,
  closingHours: 1.5,
}

// Demo store configurations
const initialConfigs: TPHHConfig[] = [
  { id: '1', storeId: '1', storeName: 'Tienda Centro', storeCode: 'T001', tphhBase: 3, openingHours: 2, closingHours: 1.5, isCustom: false },
  { id: '2', storeId: '2', storeName: 'Tienda Norte', storeCode: 'T002', tphhBase: 3.5, openingHours: 2.5, closingHours: 2, isCustom: true },
  { id: '3', storeId: '3', storeName: 'Tienda Sur', storeCode: 'T003', tphhBase: 3, openingHours: 2, closingHours: 1.5, isCustom: false },
  { id: '4', storeId: '4', storeName: 'Tienda Este', storeCode: 'T004', tphhBase: 2.5, openingHours: 1.5, closingHours: 1, isCustom: true },
  { id: '5', storeId: '5', storeName: 'Tienda Oeste', storeCode: 'T005', tphhBase: 3, openingHours: 2, closingHours: 1.5, isCustom: false },
  { id: '6', storeId: '6', storeName: 'Mall Principal', storeCode: 'T006', tphhBase: 4, openingHours: 3, closingHours: 2, isCustom: true },
  { id: '7', storeId: '7', storeName: 'Aeropuerto', storeCode: 'T007', tphhBase: 5, openingHours: 4, closingHours: 3, isCustom: true },
  { id: '8', storeId: '8', storeName: 'Centro Comercial', storeCode: 'T008', tphhBase: 3, openingHours: 2, closingHours: 1.5, isCustom: false },
]

export default function TPHHPage() {
  const [globalConfig, setGlobalConfig] = useState(defaultConfig)
  const [storeConfigs, setStoreConfigs] = useState<TPHHConfig[]>(initialConfigs)
  const [hasChanges, setHasChanges] = useState(false)
  const [editingStore, setEditingStore] = useState<string | null>(null)
  const [editValues, setEditValues] = useState({ tphhBase: 0, openingHours: 0, closingHours: 0 })

  const handleGlobalChange = (field: string, value: number) => {
    setGlobalConfig({ ...globalConfig, [field]: value })
    setHasChanges(true)
  }

  const applyGlobalToAll = () => {
    setStoreConfigs(
      storeConfigs.map((config) => ({
        ...config,
        tphhBase: globalConfig.tphhBase,
        openingHours: globalConfig.openingHours,
        closingHours: globalConfig.closingHours,
        isCustom: false,
      }))
    )
    setHasChanges(true)
  }

  const startEdit = (config: TPHHConfig) => {
    setEditingStore(config.id)
    setEditValues({
      tphhBase: config.tphhBase,
      openingHours: config.openingHours,
      closingHours: config.closingHours,
    })
  }

  const saveStoreEdit = (id: string) => {
    setStoreConfigs(
      storeConfigs.map((config) =>
        config.id === id
          ? {
              ...config,
              tphhBase: editValues.tphhBase,
              openingHours: editValues.openingHours,
              closingHours: editValues.closingHours,
              isCustom: true,
            }
          : config
      )
    )
    setEditingStore(null)
    setHasChanges(true)
  }

  const resetToGlobal = (id: string) => {
    setStoreConfigs(
      storeConfigs.map((config) =>
        config.id === id
          ? {
              ...config,
              tphhBase: globalConfig.tphhBase,
              openingHours: globalConfig.openingHours,
              closingHours: globalConfig.closingHours,
              isCustom: false,
            }
          : config
      )
    )
    setHasChanges(true)
  }

  const handleSaveChanges = () => {
    // In a real app, this would save to the database
    setHasChanges(false)
  }

  // Stats
  const customCount = storeConfigs.filter((c) => c.isCustom).length
  const defaultCount = storeConfigs.filter((c) => !c.isCustom).length
  const avgTPHH = storeConfigs.reduce((sum, c) => sum + c.tphhBase, 0) / storeConfigs.length

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold tracking-tight">Configuracion TPHH</h2>
          <p className="text-muted-foreground">
            Tiempo Promedio Hora Hombre - Configura los minutos por ticket por tienda
          </p>
        </div>
        {hasChanges && (
          <Button onClick={handleSaveChanges}>
            <Save className="h-4 w-4 mr-2" />
            Guardar Cambios
          </Button>
        )}
      </div>

      {/* Stats */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Tiendas</CardTitle>
            <Store className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{storeConfigs.length}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Usan Config Global</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">{defaultCount}</div>
            <p className="text-xs text-muted-foreground">Tiendas con valores por defecto</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Config Personalizada</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-blue-600">{customCount}</div>
            <p className="text-xs text-muted-foreground">Tiendas con valores propios</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">TPHH Promedio</CardTitle>
            <Clock className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{avgTPHH.toFixed(1)} min</div>
            <p className="text-xs text-muted-foreground">Promedio todas las tiendas</p>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="global" className="space-y-4">
        <TabsList>
          <TabsTrigger value="global">
            <Settings className="h-4 w-4 mr-2" />
            Configuracion Global
          </TabsTrigger>
          <TabsTrigger value="stores">
            <Store className="h-4 w-4 mr-2" />
            Por Tienda
          </TabsTrigger>
        </TabsList>

        {/* Global Configuration Tab */}
        <TabsContent value="global" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Valores por Defecto</CardTitle>
              <CardDescription>
                Estos valores se aplican a todas las tiendas que no tienen configuracion personalizada
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid gap-6 md:grid-cols-3">
                <div className="space-y-2">
                  <Label htmlFor="globalTPHH">TPHH Base (min/ticket)</Label>
                  <Input
                    id="globalTPHH"
                    type="number"
                    step="0.5"
                    value={globalConfig.tphhBase}
                    onChange={(e) => handleGlobalChange('tphhBase', parseFloat(e.target.value) || 0)}
                  />
                  <p className="text-xs text-muted-foreground">
                    Minutos de trabajo por cada ticket/transaccion
                  </p>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="globalOpening">Horas Apertura (fijas)</Label>
                  <Input
                    id="globalOpening"
                    type="number"
                    step="0.5"
                    value={globalConfig.openingHours}
                    onChange={(e) => handleGlobalChange('openingHours', parseFloat(e.target.value) || 0)}
                  />
                  <p className="text-xs text-muted-foreground">
                    Horas adicionales para preparacion de apertura
                  </p>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="globalClosing">Horas Cierre (fijas)</Label>
                  <Input
                    id="globalClosing"
                    type="number"
                    step="0.5"
                    value={globalConfig.closingHours}
                    onChange={(e) => handleGlobalChange('closingHours', parseFloat(e.target.value) || 0)}
                  />
                  <p className="text-xs text-muted-foreground">
                    Horas adicionales para limpieza y cierre
                  </p>
                </div>
              </div>

              <div className="rounded-lg border bg-muted/30 p-4">
                <h4 className="font-semibold mb-2">Formula de Calculo</h4>
                <code className="text-sm">
                  Horas Ideales = (Transacciones x TPHH) / 60 + Horas Apertura + Horas Cierre
                </code>
                <p className="text-sm text-muted-foreground mt-2">
                  Con los valores actuales: {globalConfig.tphhBase} min/ticket + {globalConfig.openingHours} hrs apertura + {globalConfig.closingHours} hrs cierre
                </p>
              </div>

              <Button onClick={applyGlobalToAll} variant="outline">
                <RotateCcw className="h-4 w-4 mr-2" />
                Aplicar a Todas las Tiendas
              </Button>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Per-Store Configuration Tab */}
        <TabsContent value="stores" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Configuracion por Tienda</CardTitle>
              <CardDescription>
                Personaliza el TPHH para tiendas con necesidades especificas
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="rounded-md border">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Codigo</TableHead>
                      <TableHead>Tienda</TableHead>
                      <TableHead className="text-center">TPHH (min)</TableHead>
                      <TableHead className="text-center">Hrs Apertura</TableHead>
                      <TableHead className="text-center">Hrs Cierre</TableHead>
                      <TableHead className="text-center">Estado</TableHead>
                      <TableHead className="w-[150px]"></TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {storeConfigs.map((config) => (
                      <TableRow key={config.id}>
                        <TableCell>
                          <Badge variant="outline" className="font-mono">
                            {config.storeCode}
                          </Badge>
                        </TableCell>
                        <TableCell className="font-medium">{config.storeName}</TableCell>
                        <TableCell className="text-center">
                          {editingStore === config.id ? (
                            <Input
                              type="number"
                              step="0.5"
                              value={editValues.tphhBase}
                              onChange={(e) => setEditValues({ ...editValues, tphhBase: parseFloat(e.target.value) || 0 })}
                              className="w-20 mx-auto"
                            />
                          ) : (
                            <span className="font-mono">{config.tphhBase}</span>
                          )}
                        </TableCell>
                        <TableCell className="text-center">
                          {editingStore === config.id ? (
                            <Input
                              type="number"
                              step="0.5"
                              value={editValues.openingHours}
                              onChange={(e) => setEditValues({ ...editValues, openingHours: parseFloat(e.target.value) || 0 })}
                              className="w-20 mx-auto"
                            />
                          ) : (
                            <span className="font-mono">{config.openingHours}</span>
                          )}
                        </TableCell>
                        <TableCell className="text-center">
                          {editingStore === config.id ? (
                            <Input
                              type="number"
                              step="0.5"
                              value={editValues.closingHours}
                              onChange={(e) => setEditValues({ ...editValues, closingHours: parseFloat(e.target.value) || 0 })}
                              className="w-20 mx-auto"
                            />
                          ) : (
                            <span className="font-mono">{config.closingHours}</span>
                          )}
                        </TableCell>
                        <TableCell className="text-center">
                          {config.isCustom ? (
                            <Badge variant="secondary">Personalizado</Badge>
                          ) : (
                            <Badge variant="default">Global</Badge>
                          )}
                        </TableCell>
                        <TableCell>
                          {editingStore === config.id ? (
                            <div className="flex gap-1">
                              <Button size="sm" onClick={() => saveStoreEdit(config.id)}>
                                Guardar
                              </Button>
                              <Button size="sm" variant="outline" onClick={() => setEditingStore(null)}>
                                Cancelar
                              </Button>
                            </div>
                          ) : (
                            <div className="flex gap-1">
                              <Button size="sm" variant="outline" onClick={() => startEdit(config)}>
                                Editar
                              </Button>
                              {config.isCustom && (
                                <Button size="sm" variant="ghost" onClick={() => resetToGlobal(config.id)}>
                                  <RotateCcw className="h-4 w-4" />
                                </Button>
                              )}
                            </div>
                          )}
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
