"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  IconLayoutDashboard,
  IconPackage,
  IconBuildingStore,
  IconClipboardList,
  IconUsers,
  IconChartBar,
  IconSettings,
  IconBox,
  IconHistory,
  IconLogout,
  IconCherryFilled,
  IconChevronRight,
} from "@tabler/icons-react";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarSeparator,
} from "@/components/ui/sidebar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { cn } from "@/lib/utils";
import { useLogout } from "@/hooks/use-logout";
import type { TipoUsuario } from "@/features/shared/types/usuario.type";

interface NavItem {
  label: string;
  href: string;
  icon: React.ElementType;
}

const ADMIN_NAV: NavItem[] = [
  { label: "Dashboard", href: "/admin/dashboard", icon: IconLayoutDashboard },
  { label: "Productos", href: "/admin/productos", icon: IconPackage },
  { label: "Sedes", href: "/admin/sedes", icon: IconBuildingStore },
  { label: "Inventario", href: "/admin/inventario", icon: IconBox },
  { label: "Ordenes", href: "/admin/ordenes", icon: IconClipboardList },
  { label: "Usuarios", href: "/admin/usuarios", icon: IconUsers },
  { label: "Reportes", href: "/admin/reportes", icon: IconChartBar },
  { label: "Configuracion", href: "/admin/configuracion", icon: IconSettings },
];

const POS_NAV: NavItem[] = [
  { label: "Nueva Orden", href: "/pos/nueva-orden", icon: IconClipboardList },
  { label: "Historial", href: "/pos/historial", icon: IconHistory },
  { label: "Inventario", href: "/pos/inventario", icon: IconBox },
];

export function AppSidebar({ className }: { className?: string }) {
  const pathname = usePathname();
  const { logout } = useLogout();

  const tipoUsuario =
    typeof window !== "undefined"
      ? (localStorage.getItem("tipo_usuario") as TipoUsuario | null)
      : null;

  const nombreUsuario =
    typeof window !== "undefined"
      ? (localStorage.getItem("nombre_usuario") ?? "Usuario")
      : "Usuario";

  const nombreSede =
    typeof window !== "undefined"
      ? (localStorage.getItem("nombre_sede") ?? null)
      : null;

  const isAdmin = tipoUsuario === "admin";
  const navItems = isAdmin ? ADMIN_NAV : POS_NAV;

  return (
    <Sidebar className={cn("border-r border-sidebar-border", className)} variant="sidebar" collapsible="icon">
      {/* Header */}
      <SidebarHeader className="px-3 py-4">
        <SidebarMenu>
          <SidebarMenuItem>
            <div className="flex items-center gap-2.5 px-2">
              <div className="flex size-8 shrink-0 items-center justify-center rounded-xl bg-primary/15">
                <IconCherryFilled className="size-4 text-primary" />
              </div>
              <div className="min-w-0 flex-1 group-data-[collapsible=icon]:hidden">
                <p className="truncate text-sm font-semibold text-sidebar-foreground leading-none">
                  Sakura Pastelería
                </p>
                {nombreSede ? (
                  <p className="truncate text-xs text-sidebar-foreground/60 mt-0.5">
                    {nombreSede}
                  </p>
                ) : (
                  <p className="truncate text-xs text-sidebar-foreground/60 mt-0.5">
                    Portal {isAdmin ? "Administrativo" : "POS"}
                  </p>
                )}
              </div>
            </div>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>

      <SidebarSeparator />

      {/* Navigation */}
      <SidebarContent className="px-2 py-2">
        <SidebarGroup>
          <SidebarGroupLabel className="text-xs font-medium text-sidebar-foreground/50 uppercase tracking-wider px-2 mb-1">
            {isAdmin ? "Administración" : "Punto de Venta"}
          </SidebarGroupLabel>
          <SidebarMenu>
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive =
                item.href === "/admin/dashboard"
                  ? pathname === item.href
                  : pathname.startsWith(item.href);

              return (
                <SidebarMenuItem key={item.href}>
                  <SidebarMenuButton
                    asChild
                    isActive={isActive}
                    tooltip={item.label}
                    className={cn(
                      "rounded-xl transition-all duration-150",
                      isActive
                        ? "bg-sidebar-primary/15 text-sidebar-primary font-medium"
                        : "hover:bg-sidebar-accent/60 text-sidebar-foreground/70 hover:text-sidebar-foreground"
                    )}
                  >
                    <Link href={item.href}>
                      <Icon
                        className={cn(
                          "size-4 shrink-0",
                          isActive ? "text-sidebar-primary" : ""
                        )}
                      />
                      <span>{item.label}</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              );
            })}
          </SidebarMenu>
        </SidebarGroup>
      </SidebarContent>

      <SidebarSeparator />

      {/* Footer — user + logout */}
      <SidebarFooter className="px-2 py-3">
        <SidebarMenu>
          <SidebarMenuItem>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <SidebarMenuButton
                  className="rounded-xl hover:bg-sidebar-accent/60"
                  tooltip="Cuenta"
                >
                  <div className="flex size-6 shrink-0 items-center justify-center rounded-full bg-primary/20 text-xs font-semibold text-primary uppercase">
                    {nombreUsuario.charAt(0)}
                  </div>
                  <span className="flex-1 truncate text-sm text-sidebar-foreground">
                    {nombreUsuario}
                  </span>
                  <IconChevronRight className="size-4 text-sidebar-foreground/40" />
                </SidebarMenuButton>
              </DropdownMenuTrigger>
              <DropdownMenuContent side="top" align="start" className="w-52 rounded-xl">
                <DropdownMenuItem
                  onClick={logout}
                  className="text-destructive focus:text-destructive rounded-lg cursor-pointer"
                >
                  <IconLogout className="size-4 mr-2" />
                  Cerrar sesión
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
    </Sidebar>
  );
}
