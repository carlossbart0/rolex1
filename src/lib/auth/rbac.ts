import { Role, Permission } from '@prisma/client'

// Matriz de permisos por rol
export const ROLE_PERMISSIONS: Record<Role, Permission[]> = {
  SUPER_ADMIN: Object.values(Permission) as Permission[],

  ADMIN: [
    Permission.STORES_CREATE,
    Permission.STORES_EDIT,
    Permission.STORES_VIEW,
    Permission.STORES_DELETE,
    Permission.WEEKS_MANAGE,
    Permission.WEEKS_VIEW,
    Permission.DAYPART_MANAGE,
    Permission.DAYPART_VIEW,
    Permission.CONFIG_TPHH,
    Permission.CONFIG_SALARIES,
    Permission.CONFIG_SYSTEM,
    Permission.PAYROLL_CALCULATE,
    Permission.PAYROLL_VIEW,
    Permission.SCHEDULE_CREATE,
    Permission.SCHEDULE_EDIT,
    Permission.SCHEDULE_VIEW,
    Permission.EMPLOYEES_MANAGE,
    Permission.EMPLOYEES_VIEW,
    Permission.IMPORT_DATA,
    Permission.REPORTS_VIEW,
    Permission.REPORTS_EXPORT,
    Permission.USERS_MANAGE,
  ],

  REGIONAL_MANAGER: [
    Permission.STORES_EDIT,
    Permission.STORES_VIEW,
    Permission.WEEKS_MANAGE,
    Permission.WEEKS_VIEW,
    Permission.DAYPART_MANAGE,
    Permission.DAYPART_VIEW,
    Permission.PAYROLL_CALCULATE,
    Permission.PAYROLL_VIEW,
    Permission.SCHEDULE_CREATE,
    Permission.SCHEDULE_EDIT,
    Permission.SCHEDULE_VIEW,
    Permission.EMPLOYEES_MANAGE,
    Permission.EMPLOYEES_VIEW,
    Permission.IMPORT_DATA,
    Permission.REPORTS_VIEW,
    Permission.REPORTS_EXPORT,
  ],

  STORE_MANAGER: [
    Permission.STORES_VIEW,
    Permission.WEEKS_MANAGE,
    Permission.WEEKS_VIEW,
    Permission.DAYPART_MANAGE,
    Permission.DAYPART_VIEW,
    Permission.PAYROLL_CALCULATE,
    Permission.PAYROLL_VIEW,
    Permission.SCHEDULE_CREATE,
    Permission.SCHEDULE_EDIT,
    Permission.SCHEDULE_VIEW,
    Permission.EMPLOYEES_MANAGE,
    Permission.EMPLOYEES_VIEW,
    Permission.IMPORT_DATA,
    Permission.REPORTS_VIEW,
  ],

  ASSISTANT_MANAGER: [
    Permission.STORES_VIEW,
    Permission.WEEKS_VIEW,
    Permission.DAYPART_VIEW,
    Permission.PAYROLL_VIEW,
    Permission.SCHEDULE_CREATE,
    Permission.SCHEDULE_EDIT,
    Permission.SCHEDULE_VIEW,
    Permission.EMPLOYEES_VIEW,
    Permission.REPORTS_VIEW,
  ],

  VIEWER: [
    Permission.STORES_VIEW,
    Permission.WEEKS_VIEW,
    Permission.DAYPART_VIEW,
    Permission.PAYROLL_VIEW,
    Permission.SCHEDULE_VIEW,
    Permission.EMPLOYEES_VIEW,
    Permission.REPORTS_VIEW,
  ],
}

export function hasPermission(role: Role, permission: Permission): boolean {
  return ROLE_PERMISSIONS[role]?.includes(permission) ?? false
}

export function hasAnyPermission(role: Role, permissions: Permission[]): boolean {
  return permissions.some(permission => hasPermission(role, permission))
}

export function hasAllPermissions(role: Role, permissions: Permission[]): boolean {
  return permissions.every(permission => hasPermission(role, permission))
}

export function getPermissionsForRole(role: Role): Permission[] {
  return ROLE_PERMISSIONS[role] ?? []
}

export function canAccessStore(
  role: Role,
  userStoreIds: string[],
  userRegions: string[],
  targetStoreId: string,
  targetStoreRegion?: string | null
): boolean {
  // Super Admin y Admin pueden acceder a todas las tiendas
  if (role === Role.SUPER_ADMIN || role === Role.ADMIN) {
    return true
  }

  // Regional Manager puede acceder a tiendas de su región
  if (role === Role.REGIONAL_MANAGER && targetStoreRegion) {
    return userRegions.includes(targetStoreRegion)
  }

  // Store Manager y Assistant Manager solo pueden acceder a sus tiendas asignadas
  return userStoreIds.includes(targetStoreId)
}

export function getRoleLabel(role: Role): string {
  const labels: Record<Role, string> = {
    SUPER_ADMIN: 'Super Administrador',
    ADMIN: 'Administrador',
    REGIONAL_MANAGER: 'Gerente Regional',
    STORE_MANAGER: 'Gerente de Tienda',
    ASSISTANT_MANAGER: 'Sub Gerente',
    VIEWER: 'Solo Lectura',
  }
  return labels[role] ?? role
}

export function getRoleBadgeColor(role: Role): string {
  const colors: Record<Role, string> = {
    SUPER_ADMIN: 'bg-red-500',
    ADMIN: 'bg-orange-500',
    REGIONAL_MANAGER: 'bg-blue-500',
    STORE_MANAGER: 'bg-green-500',
    ASSISTANT_MANAGER: 'bg-yellow-500',
    VIEWER: 'bg-gray-500',
  }
  return colors[role] ?? 'bg-gray-500'
}
