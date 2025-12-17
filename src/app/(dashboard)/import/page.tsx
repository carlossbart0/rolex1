'use client'

import { useState, useCallback } from 'react'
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
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from '@/components/ui/tabs'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import {
  Alert,
  AlertDescription,
  AlertTitle,
} from '@/components/ui/alert'
import { Progress } from '@/components/ui/progress'
import {
  Upload,
  FileSpreadsheet,
  FileText,
  CheckCircle,
  XCircle,
  AlertTriangle,
  Download,
  Trash2,
} from 'lucide-react'

type ImportType = 'sales' | 'employees' | 'schedules' | 'daypart'

interface ImportConfig {
  type: ImportType
  name: string
  description: string
  requiredColumns: string[]
  icon: React.ReactNode
}

const importConfigs: ImportConfig[] = [
  {
    type: 'sales',
    name: 'Ventas Semanales',
    description: 'Importar ventas por semana con datos proyectados y reales',
    requiredColumns: ['semana', 'tienda', 'venta_anterior', 'venta_actual'],
    icon: <FileSpreadsheet className="h-6 w-6" />,
  },
  {
    type: 'daypart',
    name: 'Daypart por Hora',
    description: 'Importar transacciones y ventas por hora del dia',
    requiredColumns: ['fecha', 'tienda', 'hora', 'transacciones', 'venta', 'ticket'],
    icon: <FileSpreadsheet className="h-6 w-6" />,
  },
  {
    type: 'employees',
    name: 'Empleados',
    description: 'Importar lista de empleados con sus cargos y datos',
    requiredColumns: ['codigo', 'nombre', 'apellido', 'cargo', 'tienda', 'fecha_ingreso'],
    icon: <FileText className="h-6 w-6" />,
  },
  {
    type: 'schedules',
    name: 'Horarios',
    description: 'Importar horarios programados por empleado',
    requiredColumns: ['codigo_empleado', 'fecha', 'hora_entrada', 'hora_salida', 'dia_libre'],
    icon: <FileText className="h-6 w-6" />,
  },
]

interface PreviewRow {
  [key: string]: string | number
}

interface ImportResult {
  success: boolean
  message: string
  imported: number
  errors: number
  warnings: number
}

export default function ImportPage() {
  const [selectedType, setSelectedType] = useState<ImportType>('sales')
  const [file, setFile] = useState<File | null>(null)
  const [previewData, setPreviewData] = useState<PreviewRow[]>([])
  const [columns, setColumns] = useState<string[]>([])
  const [isUploading, setIsUploading] = useState(false)
  const [uploadProgress, setUploadProgress] = useState(0)
  const [importResult, setImportResult] = useState<ImportResult | null>(null)
  const [validationErrors, setValidationErrors] = useState<string[]>([])

  const currentConfig = importConfigs.find((c) => c.type === selectedType)

  const handleFileChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0]
    if (!selectedFile) return

    setFile(selectedFile)
    setImportResult(null)
    setValidationErrors([])

    // Simulate file parsing and preview
    // In a real app, you would use Papa Parse or xlsx library here
    simulateFilePreview(selectedFile)
  }, [])

  const simulateFilePreview = (file: File) => {
    // Simulated preview data
    const mockColumns = currentConfig?.requiredColumns || []
    const mockData: PreviewRow[] = Array.from({ length: 5 }, (_, i) => {
      const row: PreviewRow = {}
      mockColumns.forEach((col) => {
        if (col.includes('semana') || col.includes('hora')) {
          row[col] = i + 1
        } else if (col.includes('venta') || col.includes('ticket')) {
          row[col] = Math.floor(Math.random() * 50000) + 10000
        } else if (col.includes('transacciones')) {
          row[col] = Math.floor(Math.random() * 100) + 20
        } else if (col.includes('fecha')) {
          row[col] = `2025-01-${String(i + 15).padStart(2, '0')}`
        } else if (col.includes('tienda')) {
          row[col] = `T00${i + 1}`
        } else if (col.includes('nombre')) {
          row[col] = ['Juan', 'Maria', 'Pedro', 'Ana', 'Carlos'][i]
        } else if (col.includes('apellido')) {
          row[col] = ['Garcia', 'Lopez', 'Martinez', 'Rodriguez', 'Sanchez'][i]
        } else if (col.includes('cargo')) {
          row[col] = ['GER', 'SUB', 'ENT', 'ASO40', 'ASO30'][i]
        } else if (col.includes('codigo')) {
          row[col] = `E00${i + 1}`
        } else if (col.includes('hora_entrada')) {
          row[col] = ['06:00', '08:00', '10:00', '14:00', '16:00'][i]
        } else if (col.includes('hora_salida')) {
          row[col] = ['14:00', '16:00', '18:00', '22:00', '00:00'][i]
        } else if (col.includes('dia_libre')) {
          row[col] = i === 3 ? 'Si' : 'No'
        } else {
          row[col] = `Valor ${i + 1}`
        }
      })
      return row
    })

    setColumns(mockColumns)
    setPreviewData(mockData)
  }

  const validateData = (): boolean => {
    const errors: string[] = []

    // Check required columns
    const missingColumns = currentConfig?.requiredColumns.filter(
      (col) => !columns.includes(col)
    )
    if (missingColumns && missingColumns.length > 0) {
      errors.push(`Columnas faltantes: ${missingColumns.join(', ')}`)
    }

    // Check for empty values
    if (previewData.length === 0) {
      errors.push('El archivo no contiene datos')
    }

    setValidationErrors(errors)
    return errors.length === 0
  }

  const handleImport = async () => {
    if (!validateData()) return

    setIsUploading(true)
    setUploadProgress(0)

    // Simulate import progress
    for (let i = 0; i <= 100; i += 10) {
      await new Promise((resolve) => setTimeout(resolve, 200))
      setUploadProgress(i)
    }

    // Simulate result
    setImportResult({
      success: true,
      message: `Se importaron ${previewData.length * 10} registros correctamente`,
      imported: previewData.length * 10,
      errors: 2,
      warnings: 5,
    })

    setIsUploading(false)
  }

  const handleClear = () => {
    setFile(null)
    setPreviewData([])
    setColumns([])
    setImportResult(null)
    setValidationErrors([])
    setUploadProgress(0)
  }

  const downloadTemplate = () => {
    // In a real app, this would generate and download a CSV/Excel template
    const headers = currentConfig?.requiredColumns.join(',') || ''
    const blob = new Blob([headers], { type: 'text/csv' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `plantilla_${selectedType}.csv`
    a.click()
    URL.revokeObjectURL(url)
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h2 className="text-3xl font-bold tracking-tight">Importar Datos</h2>
        <p className="text-muted-foreground">
          Importa datos desde archivos Excel (.xlsx) o CSV
        </p>
      </div>

      {/* Import Type Selection */}
      <div className="grid gap-4 md:grid-cols-4">
        {importConfigs.map((config) => (
          <Card
            key={config.type}
            className={`cursor-pointer transition-all hover:border-primary ${
              selectedType === config.type ? 'border-primary bg-primary/5' : ''
            }`}
            onClick={() => {
              setSelectedType(config.type)
              handleClear()
            }}
          >
            <CardHeader className="pb-2">
              <div className="flex items-center gap-2">
                {config.icon}
                <CardTitle className="text-lg">{config.name}</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">{config.description}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      <Tabs defaultValue="upload" className="space-y-4">
        <TabsList>
          <TabsTrigger value="upload">Subir Archivo</TabsTrigger>
          <TabsTrigger value="history">Historial</TabsTrigger>
        </TabsList>

        <TabsContent value="upload" className="space-y-4">
          <div className="grid gap-6 lg:grid-cols-2">
            {/* Upload Section */}
            <Card>
              <CardHeader>
                <CardTitle>Subir Archivo</CardTitle>
                <CardDescription>
                  Selecciona un archivo Excel (.xlsx) o CSV para importar {currentConfig?.name.toLowerCase()}
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {/* File Drop Zone */}
                <div
                  className={`border-2 border-dashed rounded-lg p-8 text-center transition-colors ${
                    file ? 'border-green-500 bg-green-50' : 'border-muted-foreground/25 hover:border-primary'
                  }`}
                >
                  <input
                    type="file"
                    accept=".xlsx,.xls,.csv"
                    onChange={handleFileChange}
                    className="hidden"
                    id="file-upload"
                  />
                  <label htmlFor="file-upload" className="cursor-pointer">
                    {file ? (
                      <div className="space-y-2">
                        <CheckCircle className="h-10 w-10 mx-auto text-green-500" />
                        <p className="font-medium">{file.name}</p>
                        <p className="text-sm text-muted-foreground">
                          {(file.size / 1024).toFixed(1)} KB
                        </p>
                      </div>
                    ) : (
                      <div className="space-y-2">
                        <Upload className="h-10 w-10 mx-auto text-muted-foreground" />
                        <p className="font-medium">Haz clic o arrastra un archivo aqui</p>
                        <p className="text-sm text-muted-foreground">
                          Formatos: .xlsx, .xls, .csv
                        </p>
                      </div>
                    )}
                  </label>
                </div>

                {/* Actions */}
                <div className="flex gap-2">
                  <Button variant="outline" onClick={downloadTemplate} className="flex-1">
                    <Download className="h-4 w-4 mr-2" />
                    Descargar Plantilla
                  </Button>
                  {file && (
                    <Button variant="outline" onClick={handleClear}>
                      <Trash2 className="h-4 w-4 mr-2" />
                      Limpiar
                    </Button>
                  )}
                </div>

                {/* Required Columns */}
                <div className="rounded-lg border bg-muted/30 p-4">
                  <h4 className="font-semibold mb-2">Columnas Requeridas</h4>
                  <div className="flex flex-wrap gap-2">
                    {currentConfig?.requiredColumns.map((col) => (
                      <Badge key={col} variant="secondary">
                        {col}
                      </Badge>
                    ))}
                  </div>
                </div>

                {/* Validation Errors */}
                {validationErrors.length > 0 && (
                  <Alert variant="destructive">
                    <AlertTriangle className="h-4 w-4" />
                    <AlertTitle>Errores de Validacion</AlertTitle>
                    <AlertDescription>
                      <ul className="list-disc pl-4 mt-2">
                        {validationErrors.map((error, i) => (
                          <li key={i}>{error}</li>
                        ))}
                      </ul>
                    </AlertDescription>
                  </Alert>
                )}

                {/* Progress */}
                {isUploading && (
                  <div className="space-y-2">
                    <Progress value={uploadProgress} />
                    <p className="text-sm text-center text-muted-foreground">
                      Importando... {uploadProgress}%
                    </p>
                  </div>
                )}

                {/* Import Button */}
                {file && !isUploading && !importResult && (
                  <Button onClick={handleImport} className="w-full">
                    <Upload className="h-4 w-4 mr-2" />
                    Importar {currentConfig?.name}
                  </Button>
                )}

                {/* Result */}
                {importResult && (
                  <Alert variant={importResult.success ? 'default' : 'destructive'}>
                    {importResult.success ? (
                      <CheckCircle className="h-4 w-4" />
                    ) : (
                      <XCircle className="h-4 w-4" />
                    )}
                    <AlertTitle>
                      {importResult.success ? 'Importacion Exitosa' : 'Error en Importacion'}
                    </AlertTitle>
                    <AlertDescription>
                      <p>{importResult.message}</p>
                      <div className="flex gap-4 mt-2 text-sm">
                        <span className="text-green-600">
                          {importResult.imported} importados
                        </span>
                        {importResult.errors > 0 && (
                          <span className="text-red-600">
                            {importResult.errors} errores
                          </span>
                        )}
                        {importResult.warnings > 0 && (
                          <span className="text-yellow-600">
                            {importResult.warnings} advertencias
                          </span>
                        )}
                      </div>
                    </AlertDescription>
                  </Alert>
                )}
              </CardContent>
            </Card>

            {/* Preview Section */}
            <Card>
              <CardHeader>
                <CardTitle>Vista Previa</CardTitle>
                <CardDescription>
                  {previewData.length > 0
                    ? `Mostrando ${previewData.length} filas de ejemplo`
                    : 'Sube un archivo para ver la vista previa'}
                </CardDescription>
              </CardHeader>
              <CardContent>
                {previewData.length > 0 ? (
                  <div className="rounded-md border overflow-auto max-h-[400px]">
                    <Table>
                      <TableHeader>
                        <TableRow>
                          {columns.map((col) => (
                            <TableHead key={col} className="whitespace-nowrap">
                              {col}
                            </TableHead>
                          ))}
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {previewData.map((row, i) => (
                          <TableRow key={i}>
                            {columns.map((col) => (
                              <TableCell key={col} className="font-mono text-sm">
                                {row[col]}
                              </TableCell>
                            ))}
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </div>
                ) : (
                  <div className="h-[300px] flex items-center justify-center text-muted-foreground">
                    <div className="text-center">
                      <FileSpreadsheet className="h-12 w-12 mx-auto mb-2 opacity-50" />
                      <p>Sin datos para mostrar</p>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="history">
          <Card>
            <CardHeader>
              <CardTitle>Historial de Importaciones</CardTitle>
              <CardDescription>
                Ultimas importaciones realizadas
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="rounded-md border">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Fecha</TableHead>
                      <TableHead>Tipo</TableHead>
                      <TableHead>Archivo</TableHead>
                      <TableHead className="text-center">Registros</TableHead>
                      <TableHead className="text-center">Estado</TableHead>
                      <TableHead>Usuario</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    <TableRow>
                      <TableCell>2025-01-15 10:30</TableCell>
                      <TableCell>Ventas Semanales</TableCell>
                      <TableCell className="font-mono text-sm">ventas_sem51.xlsx</TableCell>
                      <TableCell className="text-center">520</TableCell>
                      <TableCell className="text-center">
                        <Badge variant="default">Exitoso</Badge>
                      </TableCell>
                      <TableCell>admin@example.com</TableCell>
                    </TableRow>
                    <TableRow>
                      <TableCell>2025-01-14 15:45</TableCell>
                      <TableCell>Empleados</TableCell>
                      <TableCell className="font-mono text-sm">empleados_enero.csv</TableCell>
                      <TableCell className="text-center">150</TableCell>
                      <TableCell className="text-center">
                        <Badge variant="default">Exitoso</Badge>
                      </TableCell>
                      <TableCell>admin@example.com</TableCell>
                    </TableRow>
                    <TableRow>
                      <TableCell>2025-01-13 09:15</TableCell>
                      <TableCell>Daypart</TableCell>
                      <TableCell className="font-mono text-sm">daypart_t001.xlsx</TableCell>
                      <TableCell className="text-center">1,190</TableCell>
                      <TableCell className="text-center">
                        <Badge variant="secondary">Parcial</Badge>
                      </TableCell>
                      <TableCell>manager@example.com</TableCell>
                    </TableRow>
                    <TableRow>
                      <TableCell>2025-01-12 14:20</TableCell>
                      <TableCell>Horarios</TableCell>
                      <TableCell className="font-mono text-sm">horarios_sem51.csv</TableCell>
                      <TableCell className="text-center">0</TableCell>
                      <TableCell className="text-center">
                        <Badge variant="destructive">Error</Badge>
                      </TableCell>
                      <TableCell>manager@example.com</TableCell>
                    </TableRow>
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
