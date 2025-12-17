'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import {
  Building2,
  Calendar,
  CalendarDays,
  Clock,
  DollarSign,
  FileSpreadsheet,
  LayoutDashboard,
  Settings,
  Users,
  ChevronDown,
} from 'lucide-react'
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
} from '@/components/ui/sidebar'
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from '@/components/ui/collapsible'

const mainNavItems = [
  {
    title: 'Dashboard',
    url: '/dashboard',
    icon: LayoutDashboard,
  },
  {
    title: 'Tiendas',
    url: '/stores',
    icon: Building2,
  },
]

const storeNavItems = [
  {
    title: 'Gestion de Tienda',
    icon: Building2,
    items: [
      { title: '52 Semanas', url: '/stores/[id]/weeks', icon: CalendarDays },
      { title: 'Daypart', url: '/stores/[id]/daypart', icon: Clock },
      { title: 'Horas Ideales', url: '/stores/[id]/ideal-hours', icon: Clock },
      { title: 'Nomina Express', url: '/stores/[id]/payroll', icon: DollarSign },
      { title: 'Calendario', url: '/stores/[id]/schedule', icon: Calendar },
      { title: 'Empleados', url: '/stores/[id]/employees', icon: Users },
    ],
  },
]

const settingsNavItems = [
  {
    title: 'Configuracion',
    icon: Settings,
    items: [
      { title: 'Cargos y Salarios', url: '/settings/positions', icon: DollarSign },
      { title: 'TPHH Global', url: '/settings/tphh', icon: Clock },
      { title: 'Usuarios', url: '/settings/users', icon: Users },
    ],
  },
]

const importNavItems = [
  {
    title: 'Importar Datos',
    url: '/import',
    icon: FileSpreadsheet,
  },
]

export function AppSidebar() {
  const pathname = usePathname()

  return (
    <Sidebar>
      <SidebarHeader className="border-b px-6 py-4">
        <Link href="/dashboard" className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
            <Clock className="h-5 w-5" />
          </div>
          <div className="flex flex-col">
            <span className="text-lg font-bold">Rolex</span>
            <span className="text-xs text-muted-foreground">Gestion de Horarios</span>
          </div>
        </Link>
      </SidebarHeader>

      <SidebarContent>
        {/* Main Navigation */}
        <SidebarGroup>
          <SidebarGroupLabel>Principal</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {mainNavItems.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton asChild isActive={pathname === item.url}>
                    <Link href={item.url}>
                      <item.icon className="h-4 w-4" />
                      <span>{item.title}</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        {/* Store Management - Collapsible */}
        <SidebarGroup>
          <SidebarGroupLabel>Tienda Seleccionada</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {storeNavItems.map((group) => (
                <Collapsible key={group.title} defaultOpen className="group/collapsible">
                  <SidebarMenuItem>
                    <CollapsibleTrigger asChild>
                      <SidebarMenuButton>
                        <group.icon className="h-4 w-4" />
                        <span>{group.title}</span>
                        <ChevronDown className="ml-auto h-4 w-4 transition-transform group-data-[state=open]/collapsible:rotate-180" />
                      </SidebarMenuButton>
                    </CollapsibleTrigger>
                    <CollapsibleContent>
                      <SidebarMenuSub>
                        {group.items.map((item) => (
                          <SidebarMenuSubItem key={item.title}>
                            <SidebarMenuSubButton
                              asChild
                              isActive={pathname.includes(item.url.replace('[id]', ''))}
                            >
                              <Link href={item.url.replace('[id]', 'current')}>
                                <item.icon className="h-4 w-4" />
                                <span>{item.title}</span>
                              </Link>
                            </SidebarMenuSubButton>
                          </SidebarMenuSubItem>
                        ))}
                      </SidebarMenuSub>
                    </CollapsibleContent>
                  </SidebarMenuItem>
                </Collapsible>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        {/* Import */}
        <SidebarGroup>
          <SidebarGroupLabel>Datos</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {importNavItems.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton asChild isActive={pathname === item.url}>
                    <Link href={item.url}>
                      <item.icon className="h-4 w-4" />
                      <span>{item.title}</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        {/* Settings - Collapsible */}
        <SidebarGroup>
          <SidebarGroupLabel>Sistema</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {settingsNavItems.map((group) => (
                <Collapsible key={group.title} className="group/collapsible">
                  <SidebarMenuItem>
                    <CollapsibleTrigger asChild>
                      <SidebarMenuButton>
                        <group.icon className="h-4 w-4" />
                        <span>{group.title}</span>
                        <ChevronDown className="ml-auto h-4 w-4 transition-transform group-data-[state=open]/collapsible:rotate-180" />
                      </SidebarMenuButton>
                    </CollapsibleTrigger>
                    <CollapsibleContent>
                      <SidebarMenuSub>
                        {group.items.map((item) => (
                          <SidebarMenuSubItem key={item.title}>
                            <SidebarMenuSubButton
                              asChild
                              isActive={pathname === item.url}
                            >
                              <Link href={item.url}>
                                <item.icon className="h-4 w-4" />
                                <span>{item.title}</span>
                              </Link>
                            </SidebarMenuSubButton>
                          </SidebarMenuSubItem>
                        ))}
                      </SidebarMenuSub>
                    </CollapsibleContent>
                  </SidebarMenuItem>
                </Collapsible>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      <SidebarFooter className="border-t p-4">
        <div className="text-xs text-muted-foreground">
          Sistema de Gestion de Horarios
          <br />
          v1.0.0
        </div>
      </SidebarFooter>
    </Sidebar>
  )
}
