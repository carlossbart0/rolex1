import { PrismaClient, Role, Permission, ContractType } from '@prisma/client'

const prisma = new PrismaClient()

async function main() {
  console.log('Starting database seed...')

  // Create role-permission mappings
  const rolePermissions: { role: Role; permission: Permission }[] = [
    // SUPER_ADMIN - All permissions
    ...Object.values(Permission).map((permission) => ({
      role: Role.SUPER_ADMIN,
      permission,
    })),

    // ADMIN - Most permissions except user management
    ...[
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
    ].map((permission) => ({
      role: Role.ADMIN,
      permission,
    })),

    // REGIONAL_MANAGER
    ...[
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
    ].map((permission) => ({
      role: Role.REGIONAL_MANAGER,
      permission,
    })),

    // STORE_MANAGER
    ...[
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
    ].map((permission) => ({
      role: Role.STORE_MANAGER,
      permission,
    })),

    // ASSISTANT_MANAGER
    ...[
      Permission.STORES_VIEW,
      Permission.WEEKS_VIEW,
      Permission.DAYPART_VIEW,
      Permission.PAYROLL_VIEW,
      Permission.SCHEDULE_CREATE,
      Permission.SCHEDULE_EDIT,
      Permission.SCHEDULE_VIEW,
      Permission.EMPLOYEES_VIEW,
      Permission.REPORTS_VIEW,
    ].map((permission) => ({
      role: Role.ASSISTANT_MANAGER,
      permission,
    })),

    // VIEWER
    ...[
      Permission.STORES_VIEW,
      Permission.WEEKS_VIEW,
      Permission.DAYPART_VIEW,
      Permission.PAYROLL_VIEW,
      Permission.SCHEDULE_VIEW,
      Permission.EMPLOYEES_VIEW,
      Permission.REPORTS_VIEW,
    ].map((permission) => ({
      role: Role.VIEWER,
      permission,
    })),
  ]

  // Upsert role permissions
  for (const rp of rolePermissions) {
    await prisma.rolePermission.upsert({
      where: {
        role_permission: {
          role: rp.role,
          permission: rp.permission,
        },
      },
      update: {},
      create: rp,
    })
  }
  console.log('Role permissions created')

  // Create positions
  const positions = [
    { name: 'Gerente', code: 'GER', baseSalary: 2500, weeklyHours: 48, countsAsLabor: true },
    { name: 'Sub Gerente', code: 'SUB', baseSalary: 1800, weeklyHours: 48, countsAsLabor: true },
    { name: 'Entrenador', code: 'ENT', baseSalary: 1200, weeklyHours: 40, countsAsLabor: true },
    { name: 'Asociado 40h', code: 'ASO40', baseSalary: 800, weeklyHours: 40, countsAsLabor: true },
    { name: 'Asociado 30h', code: 'ASO30', baseSalary: 600, weeklyHours: 30, countsAsLabor: true },
    { name: 'Asociado 20h', code: 'ASO20', baseSalary: 400, weeklyHours: 20, countsAsLabor: true },
    { name: 'PCD', code: 'PCD', baseSalary: 400, weeklyHours: 20, countsAsLabor: true },
    { name: 'Motorizado', code: 'MOT', baseSalary: 400, weeklyHours: 0, countsAsLabor: false },
    { name: 'Guardia', code: 'GUA', baseSalary: 500, weeklyHours: 0, countsAsLabor: false },
  ]

  for (const pos of positions) {
    await prisma.position.upsert({
      where: { code: pos.code },
      update: pos,
      create: pos,
    })
  }
  console.log('Positions created')

  // Create admin user
  const adminUser = await prisma.user.upsert({
    where: { email: 'admin@rolex.com' },
    update: {},
    create: {
      email: 'admin@rolex.com',
      password: '$2a$10$K7L1OJ45/4Y2nIvhRVpCe.FSmhDdWoXehVzJptJ/op0lSsvqNu/1u', // "password123"
      name: 'Administrador',
      role: Role.SUPER_ADMIN,
      active: true,
    },
  })
  console.log('Admin user created:', adminUser.email)

  // Create sample stores (10 stores for demo)
  const regions = ['Norte', 'Sur', 'Este', 'Oeste', 'Centro']
  const storeNames = [
    'Centro Historico',
    'Mall Principal',
    'Plaza Norte',
    'Aeropuerto',
    'Terminal Sur',
    'Centro Comercial Este',
    'Plaza Oeste',
    'Zona Industrial',
    'Universidad',
    'Hospital Central',
  ]

  for (let i = 0; i < 10; i++) {
    const storeCode = String(i + 1).padStart(3, '0')
    const store = await prisma.store.upsert({
      where: { code: storeCode },
      update: {},
      create: {
        code: storeCode,
        name: storeNames[i],
        address: `Calle Principal ${(i + 1) * 100}`,
        region: regions[i % 5],
        active: true,
      },
    })

    // Create TPHH config for each store
    await prisma.storeTPHHConfig.upsert({
      where: { storeId: store.id },
      update: {},
      create: {
        storeId: store.id,
        tphhBase: 3,
        tphhOpening: 3.5,
        tphhClosing: 2.5,
        openingHours: 2,
        closingHours: 1.5,
      },
    })

    // Create operating hours
    await prisma.storeOperatingHours.upsert({
      where: { storeId: store.id },
      update: {},
      create: {
        storeId: store.id,
        openTime: '06:00',
        closeTime: '23:00',
      },
    })

    // Get positions for employee creation
    const positionsDb = await prisma.position.findMany()

    // Create sample employees for each store
    const employeeConfigs = [
      { posCode: 'GER', count: 1 },
      { posCode: 'SUB', count: 2 },
      { posCode: 'ENT', count: 1 },
      { posCode: 'ASO40', count: 3 },
      { posCode: 'ASO30', count: 2 },
      { posCode: 'ASO20', count: 1 },
      { posCode: 'PCD', count: 1 },
      { posCode: 'MOT', count: 2 },
      { posCode: 'GUA', count: 1 },
    ]

    const firstNames = ['Juan', 'Maria', 'Pedro', 'Ana', 'Carlos', 'Laura', 'Roberto', 'Sofia', 'Miguel', 'Fernando', 'Jose', 'Patricia', 'Luis', 'Carmen']
    const lastNames = ['Garcia', 'Lopez', 'Martinez', 'Rodriguez', 'Sanchez', 'Gomez', 'Diaz', 'Hernandez', 'Torres', 'Castillo', 'Ramirez', 'Flores', 'Rivera', 'Morales']

    let empIndex = 0
    for (const config of employeeConfigs) {
      const position = positionsDb.find(p => p.code === config.posCode)
      if (!position) continue

      for (let j = 0; j < config.count; j++) {
        const empCode = `E${storeCode}${String(empIndex + 1).padStart(2, '0')}`
        await prisma.employee.upsert({
          where: {
            storeId_code: {
              storeId: store.id,
              code: empCode,
            },
          },
          update: {},
          create: {
            storeId: store.id,
            positionId: position.id,
            code: empCode,
            firstName: firstNames[(empIndex + i) % firstNames.length],
            lastName: lastNames[(empIndex + i) % lastNames.length],
            contractType: position.weeklyHours > 0
              ? (position.weeklyHours >= 40 ? ContractType.HOURS_40 : position.weeklyHours >= 30 ? ContractType.HOURS_30 : ContractType.HOURS_20)
              : ContractType.VARIABLE,
            contractHours: position.weeklyHours,
            active: true,
          },
        })
        empIndex++
      }
    }

    console.log(`Store ${storeCode} - ${storeNames[i]} created with ${empIndex} employees`)
  }

  console.log('Seed completed successfully!')
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
