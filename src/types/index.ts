import { Role, Permission, ContractType } from '@prisma/client'

// Re-export Prisma types
export { Role, Permission, ContractType }

// ==================== Auth Types ====================
export interface SessionUser {
  id: string
  email: string
  name: string
  role: Role
  assignedStoreIds: string[]
  assignedRegions: string[]
}

// ==================== Store Types ====================
export interface StoreWithRelations {
  id: string
  code: string
  name: string
  address: string | null
  city: string | null
  region: string | null
  phone: string | null
  active: boolean
  operatingHours?: StoreOperatingHoursData | null
  tphhConfig?: TPHHConfigData | null
}

export interface StoreOperatingHoursData {
  openTime: string
  closeTime: string
  mondayOpen?: string | null
  mondayClose?: string | null
  tuesdayOpen?: string | null
  tuesdayClose?: string | null
  wednesdayOpen?: string | null
  wednesdayClose?: string | null
  thursdayOpen?: string | null
  thursdayClose?: string | null
  fridayOpen?: string | null
  fridayClose?: string | null
  saturdayOpen?: string | null
  saturdayClose?: string | null
  sundayOpen?: string | null
  sundayClose?: string | null
}

// ==================== Week Types ====================
export interface WeekDataSummary {
  id: string
  weekNumber: number
  year: number
  startDate: Date
  endDate: Date
  previousSales: number
  currentSales: number
  salesDiffAmount: number
  salesDiffPercent: number
}

// ==================== Daypart Types ====================
export interface DaypartHourlyData {
  id: string
  dayOfWeek: number
  hour: number
  hourLabel: string
  projectedSales: number
  projectedTransactions: number
  projectedAvgTicket: number
  actualSales: number | null
  actualTransactions: number | null
  actualAvgTicket: number | null
  salesPercentOfDay: number
  transactionPercentOfDay: number
  idealHours: number | null
}

export interface DailyDaypartSummary {
  dayOfWeek: number
  dayName: string
  totalProjectedSales: number
  totalProjectedTransactions: number
  totalActualSales: number | null
  totalActualTransactions: number | null
  openingIdealHours: number
  salesIdealHours: number
  closingIdealHours: number
  totalIdealHours: number
  hourlyData: DaypartHourlyData[]
}

// ==================== TPHH Types ====================
export interface TPHHConfigData {
  tphhBase: number
  tphhOpening: number
  tphhClosing: number
  openingHours: number
  closingHours: number
}

// ==================== Position Types ====================
export interface PositionData {
  id: string
  name: string
  code: string
  baseSalary: number
  hourlyRate: number | null
  weeklyHours: number
  countsAsLabor: boolean
  sortOrder: number
  active: boolean
}

// ==================== Employee Types ====================
export interface EmployeeData {
  id: string
  code: string
  firstName: string
  lastName: string
  email: string | null
  phone: string | null
  contractType: ContractType
  contractHours: number
  position: PositionData
  active: boolean
}

// ==================== Schedule Types ====================
export interface ScheduleEntry {
  id: string
  employeeId: string
  employee: EmployeeData
  date: Date
  startTime: string | null
  endTime: string | null
  breakMinutes: number
  isDayOff: boolean
  notes: string | null
}

export interface WeeklySchedule {
  employeeId: string
  employee: EmployeeData
  days: {
    [key: number]: ScheduleEntry | null // 0-6 for Sun-Sat
  }
  totalHours: number
  daysOff: number
}

// ==================== Payroll Types ====================
export interface StaffAssignment {
  managers: number
  subManagers: number
  trainers: number
  associates20h: number
  associates30h: number
  associates40h: number
  pcd: number
  drivers: number
  guards: number
}

export interface PayrollCalculationResult {
  idealWeeklyHours: number
  projectedWeeklySales: number
  projectedMonthlySales: number
  staffAssignment: StaffAssignment
  totalAssignedHours: number
  hoursDifference: number
  meetsIdealHours: boolean
  estimatedPayrollMonth: number
  payrollPercentOfSales: number
  breakdown: PayrollBreakdownItem[]
}

export interface PayrollBreakdownItem {
  positionName: string
  positionCode: string
  quantity: number
  hoursPerWeek: number
  totalHours: number
  monthlySalary: number
  countsAsLabor: boolean
}

// ==================== Import Types ====================
export interface ImportResult {
  success: boolean
  totalRows: number
  importedRows: number
  errors: ImportError[]
}

export interface ImportError {
  row: number
  field: string
  message: string
}

// ==================== Chart Types ====================
export interface ChartDataPoint {
  label: string
  value: number
  percentage?: number
}

export interface WeekComparisonData {
  weekNumber: number
  previousSales: number
  currentSales: number
  difference: number
  percentChange: number
}

// ==================== Filter Types ====================
export interface StoreFilters {
  search?: string
  region?: string
  active?: boolean
}

export interface WeekFilters {
  year?: number
  weekNumber?: number
}

// ==================== RBAC Types ====================
export interface RolePermissions {
  role: Role
  permissions: Permission[]
}

export const DAY_NAMES = [
  'Domingo',
  'Lunes',
  'Martes',
  'Miércoles',
  'Jueves',
  'Viernes',
  'Sábado',
] as const

export const DAY_NAMES_SHORT = ['Dom', 'Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb'] as const
