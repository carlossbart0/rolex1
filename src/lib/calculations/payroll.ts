import { StaffAssignment, PayrollCalculationResult, PayrollBreakdownItem, PositionData } from '@/types'

// Códigos de posición predefinidos
export const POSITION_CODES = {
  MANAGER: 'GER',
  SUB_MANAGER: 'SUB',
  TRAINER: 'ENT',
  ASSOCIATE_20H: 'ASO20',
  ASSOCIATE_30H: 'ASO30',
  ASSOCIATE_40H: 'ASO40',
  PCD: 'PCD',
  DRIVER: 'MOT',
  GUARD: 'GUA',
} as const

// Horas semanales por tipo de contrato
export const CONTRACT_HOURS: Record<string, number> = {
  GER: 48,
  SUB: 48,
  ENT: 40,
  ASO20: 20,
  ASO30: 30,
  ASO40: 40,
  PCD: 20,
  MOT: 0, // No cuenta
  GUA: 0, // No cuenta
}

export interface PayrollInput {
  idealWeeklyHours: number
  projectedWeeklySales: number
  staffAssignment: StaffAssignment
  positions: PositionData[]
}

/**
 * Calcula la nómina express basada en la asignación de personal
 */
export function calculatePayroll(input: PayrollInput): PayrollCalculationResult {
  const { idealWeeklyHours, projectedWeeklySales, staffAssignment, positions } = input

  const positionMap = new Map(positions.map(p => [p.code, p]))

  const breakdown: PayrollBreakdownItem[] = []
  let totalAssignedHours = 0
  let totalMonthlyPayroll = 0

  // Mapeo de assignment a códigos de posición
  const assignmentMapping: Array<{ key: keyof StaffAssignment; code: string; name: string }> = [
    { key: 'managers', code: POSITION_CODES.MANAGER, name: 'Gerente' },
    { key: 'subManagers', code: POSITION_CODES.SUB_MANAGER, name: 'Sub Gerente' },
    { key: 'trainers', code: POSITION_CODES.TRAINER, name: 'Entrenador' },
    { key: 'associates40h', code: POSITION_CODES.ASSOCIATE_40H, name: 'Asociado 40h' },
    { key: 'associates30h', code: POSITION_CODES.ASSOCIATE_30H, name: 'Asociado 30h' },
    { key: 'associates20h', code: POSITION_CODES.ASSOCIATE_20H, name: 'Asociado 20h' },
    { key: 'pcd', code: POSITION_CODES.PCD, name: 'PCD' },
    { key: 'drivers', code: POSITION_CODES.DRIVER, name: 'Motorizado' },
    { key: 'guards', code: POSITION_CODES.GUARD, name: 'Guardia' },
  ]

  for (const mapping of assignmentMapping) {
    const quantity = staffAssignment[mapping.key]
    if (quantity > 0) {
      const position = positionMap.get(mapping.code)
      const weeklyHours = position?.weeklyHours ?? CONTRACT_HOURS[mapping.code] ?? 0
      const monthlySalary = position ? Number(position.baseSalary) * quantity : 0
      const countsAsLabor = position?.countsAsLabor ?? true

      const totalHours = weeklyHours * quantity

      if (countsAsLabor) {
        totalAssignedHours += totalHours
      }

      totalMonthlyPayroll += monthlySalary

      breakdown.push({
        positionName: position?.name ?? mapping.name,
        positionCode: mapping.code,
        quantity,
        hoursPerWeek: weeklyHours,
        totalHours,
        monthlySalary,
        countsAsLabor,
      })
    }
  }

  const hoursDifference = totalAssignedHours - idealWeeklyHours
  const meetsIdealHours = totalAssignedHours >= idealWeeklyHours
  const projectedMonthlySales = projectedWeeklySales * 4
  const payrollPercentOfSales = projectedMonthlySales > 0
    ? (totalMonthlyPayroll / projectedMonthlySales) * 100
    : 0

  return {
    idealWeeklyHours,
    projectedWeeklySales,
    projectedMonthlySales,
    staffAssignment,
    totalAssignedHours,
    hoursDifference: Math.round(hoursDifference * 100) / 100,
    meetsIdealHours,
    estimatedPayrollMonth: Math.round(totalMonthlyPayroll * 100) / 100,
    payrollPercentOfSales: Math.round(payrollPercentOfSales * 100) / 100,
    breakdown,
  }
}

/**
 * Calcula una asignación de personal sugerida basada en horas ideales
 */
export function suggestStaffAssignment(
  idealWeeklyHours: number,
  positions: PositionData[]
): StaffAssignment {
  // Empezamos con los cargos fijos
  const suggestion: StaffAssignment = {
    managers: 1,
    subManagers: 2,
    trainers: 1,
    associates20h: 0,
    associates30h: 0,
    associates40h: 0,
    pcd: 0,
    drivers: 0,
    guards: 0,
  }

  // Horas ya cubiertas por gerencia
  const positionMap = new Map(positions.map(p => [p.code, p]))

  let coveredHours = 0
  coveredHours += (positionMap.get(POSITION_CODES.MANAGER)?.weeklyHours ?? 48) * suggestion.managers
  coveredHours += (positionMap.get(POSITION_CODES.SUB_MANAGER)?.weeklyHours ?? 48) * suggestion.subManagers
  coveredHours += (positionMap.get(POSITION_CODES.TRAINER)?.weeklyHours ?? 40) * suggestion.trainers

  // Horas restantes a cubrir
  let remainingHours = idealWeeklyHours - coveredHours

  // Distribuir en asociados, preferir 40h primero, luego 30h, luego 20h
  const hours40 = positionMap.get(POSITION_CODES.ASSOCIATE_40H)?.weeklyHours ?? 40
  const hours30 = positionMap.get(POSITION_CODES.ASSOCIATE_30H)?.weeklyHours ?? 30
  const hours20 = positionMap.get(POSITION_CODES.ASSOCIATE_20H)?.weeklyHours ?? 20

  while (remainingHours > 0) {
    if (remainingHours >= hours40) {
      suggestion.associates40h++
      remainingHours -= hours40
    } else if (remainingHours >= hours30) {
      suggestion.associates30h++
      remainingHours -= hours30
    } else if (remainingHours >= hours20) {
      suggestion.associates20h++
      remainingHours -= hours20
    } else {
      // Si quedan pocas horas, agregar un 20h
      suggestion.associates20h++
      break
    }
  }

  return suggestion
}

/**
 * Valida si la asignación cumple con las horas ideales
 */
export function validateStaffAssignment(
  staffAssignment: StaffAssignment,
  idealWeeklyHours: number,
  positions: PositionData[]
): {
  isValid: boolean
  totalHours: number
  difference: number
  percentDifference: number
} {
  const result = calculatePayroll({
    idealWeeklyHours,
    projectedWeeklySales: 0,
    staffAssignment,
    positions,
  })

  const percentDifference = idealWeeklyHours > 0
    ? (result.hoursDifference / idealWeeklyHours) * 100
    : 0

  return {
    isValid: result.meetsIdealHours,
    totalHours: result.totalAssignedHours,
    difference: result.hoursDifference,
    percentDifference: Math.round(percentDifference * 100) / 100,
  }
}

/**
 * Obtiene el total de empleados de una asignación
 */
export function getTotalEmployees(staffAssignment: StaffAssignment): number {
  return (
    staffAssignment.managers +
    staffAssignment.subManagers +
    staffAssignment.trainers +
    staffAssignment.associates20h +
    staffAssignment.associates30h +
    staffAssignment.associates40h +
    staffAssignment.pcd +
    staffAssignment.drivers +
    staffAssignment.guards
  )
}

/**
 * Obtiene el total de empleados que cuentan para horas hombre
 */
export function getLaborEmployees(staffAssignment: StaffAssignment): number {
  return (
    staffAssignment.managers +
    staffAssignment.subManagers +
    staffAssignment.trainers +
    staffAssignment.associates20h +
    staffAssignment.associates30h +
    staffAssignment.associates40h +
    staffAssignment.pcd
  )
}
