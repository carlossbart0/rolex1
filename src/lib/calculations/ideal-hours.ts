import { TPHHConfigData, DaypartHourlyData } from '@/types'

export interface IdealHoursInput {
  transactions: number
  tphhMinutes: number
  isOpeningHour: boolean
  isClosingHour: boolean
  openingHoursFixed: number
  closingHoursFixed: number
}

export interface DailyIdealHoursResult {
  dayOfWeek: number
  openingHours: number
  salesHours: number
  closingHours: number
  totalHours: number
  hourlyBreakdown: HourlyIdealHours[]
}

export interface HourlyIdealHours {
  hour: number
  hourLabel: string
  transactions: number
  baseHours: number
  additionalHours: number
  totalHours: number
  isOpening: boolean
  isClosing: boolean
}

/**
 * Calcula las horas ideales para una hora específica basado en transacciones y TPHH
 */
export function calculateIdealHoursForHour(input: IdealHoursInput): number {
  // Horas base = (transacciones * TPHH en minutos) / 60
  const baseHours = (input.transactions * input.tphhMinutes) / 60

  let additionalHours = 0

  // Agregar horas fijas de apertura si es la primera hora
  if (input.isOpeningHour) {
    additionalHours += input.openingHoursFixed
  }

  // Agregar horas fijas de cierre si es la última hora
  if (input.isClosingHour) {
    additionalHours += input.closingHoursFixed
  }

  return baseHours + additionalHours
}

/**
 * Calcula las horas ideales para un día completo
 */
export function calculateDailyIdealHours(
  dayOfWeek: number,
  hourlyData: DaypartHourlyData[],
  tphhConfig: TPHHConfigData,
  openTime: string,
  closeTime: string
): DailyIdealHoursResult {
  const openHour = parseInt(openTime.split(':')[0])
  const closeHour = parseInt(closeTime.split(':')[0])

  // Filtrar datos del día específico y ordenar por hora
  const dayData = hourlyData
    .filter(d => d.dayOfWeek === dayOfWeek)
    .sort((a, b) => a.hour - b.hour)

  let totalOpeningHours = 0
  let totalSalesHours = 0
  let totalClosingHours = 0

  const hourlyBreakdown: HourlyIdealHours[] = dayData.map((hourData, index) => {
    const isOpening = index === 0 || hourData.hour === openHour
    const isClosing = index === dayData.length - 1 || hourData.hour === closeHour - 1

    const transactions = hourData.actualTransactions ?? hourData.projectedTransactions
    const baseHours = (transactions * tphhConfig.tphhBase) / 60

    let additionalHours = 0
    if (isOpening) {
      additionalHours = tphhConfig.openingHours
      totalOpeningHours += tphhConfig.openingHours
    }
    if (isClosing) {
      additionalHours += tphhConfig.closingHours
      totalClosingHours += tphhConfig.closingHours
    }

    const totalHours = baseHours + additionalHours
    totalSalesHours += baseHours

    return {
      hour: hourData.hour,
      hourLabel: hourData.hourLabel,
      transactions,
      baseHours: Math.round(baseHours * 100) / 100,
      additionalHours: Math.round(additionalHours * 100) / 100,
      totalHours: Math.round(totalHours * 100) / 100,
      isOpening,
      isClosing,
    }
  })

  return {
    dayOfWeek,
    openingHours: Math.round(totalOpeningHours * 100) / 100,
    salesHours: Math.round(totalSalesHours * 100) / 100,
    closingHours: Math.round(totalClosingHours * 100) / 100,
    totalHours: Math.round((totalOpeningHours + totalSalesHours + totalClosingHours) * 100) / 100,
    hourlyBreakdown,
  }
}

/**
 * Calcula las horas ideales para toda la semana
 */
export function calculateWeeklyIdealHours(
  hourlyData: DaypartHourlyData[],
  tphhConfig: TPHHConfigData,
  openTime: string,
  closeTime: string
): {
  dailyResults: DailyIdealHoursResult[]
  weeklyTotal: number
  weeklyOpening: number
  weeklySales: number
  weeklyClosing: number
} {
  const dailyResults: DailyIdealHoursResult[] = []

  // Calcular para cada día de la semana (0-6)
  for (let day = 0; day < 7; day++) {
    const dayData = hourlyData.filter(d => d.dayOfWeek === day)
    if (dayData.length > 0) {
      dailyResults.push(
        calculateDailyIdealHours(day, hourlyData, tphhConfig, openTime, closeTime)
      )
    }
  }

  const weeklyTotal = dailyResults.reduce((sum, day) => sum + day.totalHours, 0)
  const weeklyOpening = dailyResults.reduce((sum, day) => sum + day.openingHours, 0)
  const weeklySales = dailyResults.reduce((sum, day) => sum + day.salesHours, 0)
  const weeklyClosing = dailyResults.reduce((sum, day) => sum + day.closingHours, 0)

  return {
    dailyResults,
    weeklyTotal: Math.round(weeklyTotal * 100) / 100,
    weeklyOpening: Math.round(weeklyOpening * 100) / 100,
    weeklySales: Math.round(weeklySales * 100) / 100,
    weeklyClosing: Math.round(weeklyClosing * 100) / 100,
  }
}

/**
 * Genera las horas del daypart basado en horario de operación
 */
export function generateDaypartHours(openTime: string, closeTime: string): number[] {
  const openHour = parseInt(openTime.split(':')[0])
  const closeHour = parseInt(closeTime.split(':')[0])

  const hours: number[] = []
  for (let h = openHour; h < closeHour; h++) {
    hours.push(h)
  }

  return hours
}

/**
 * Genera la etiqueta de hora
 */
export function formatHourLabel(hour: number): string {
  const startHour = hour.toString().padStart(2, '0')
  const endHour = ((hour + 1) % 24).toString().padStart(2, '0')
  return `${startHour}:00-${endHour}:00`
}
