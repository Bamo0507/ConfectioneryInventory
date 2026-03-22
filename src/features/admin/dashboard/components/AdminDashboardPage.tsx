"use client";

import {
  IconCurrencyDollar,
  IconShoppingCart,
  IconReceipt,
  IconAlertTriangle,
  IconRefresh,
} from "@tabler/icons-react";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { useAdminDashboard } from "../hooks/useAdminDashboard";
import { KpiCard } from "./KpiCard";
import { VentasPorSedeChart } from "./VentasPorSedeChart";
import { VentasPorCategoriaChart } from "./VentasPorCategoriaChart";
import { TendenciaSemanalChart } from "./TendenciaSemanalChart";
import { TopProductosChart } from "./TopProductosChart";
import { AlertasStockList } from "./AlertasStockList";

export function AdminDashboardPage() {
  const { data, isLoading, error, refetch } = useAdminDashboard();

  if (isLoading) {
    return (
      <div className="space-y-6 px-2 py-2 md:px-4 xl:px-8">
        <Skeleton className="h-8 w-48 rounded-lg" />
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {Array.from({ length: 4 }).map((_, i) => (
            <Skeleton key={i} className="h-28 rounded-xl" />
          ))}
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          <div className="lg:col-span-2"><Skeleton className="h-72 rounded-xl" /></div>
          <Skeleton className="h-72 rounded-xl" />
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          <div className="lg:col-span-2"><Skeleton className="h-72 rounded-xl" /></div>
          <Skeleton className="h-72 rounded-xl" />
        </div>
        <Skeleton className="h-48 rounded-xl" />
      </div>
    );
  }

  if (error || !data) {
    return (
      <div className="flex flex-col items-center justify-center py-24 gap-3">
        <p className="text-destructive text-sm">Error al cargar el dashboard</p>
        <Button variant="outline" size="sm" onClick={() => refetch()}>
          <IconRefresh className="size-4 mr-2" />
          Reintentar
        </Button>
      </div>
    );
  }

  return (
    <div className="space-y-6 px-2 py-2 md:px-4 xl:px-8">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold tracking-tight">Dashboard</h1>
        <Button variant="ghost" size="sm" onClick={() => refetch()} className="text-muted-foreground">
          <IconRefresh className="size-4 mr-1.5" />
          Actualizar
        </Button>
      </div>

      {/* KPI Row */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <KpiCard label="Ventas hoy" value={data.kpis.ventas_hoy} icon={IconCurrencyDollar} format="currency" />
        <KpiCard label="Ordenes hoy" value={data.kpis.ordenes_hoy} icon={IconShoppingCart} format="integer" />
        <KpiCard label="Ticket promedio" value={data.kpis.ticket_promedio} icon={IconReceipt} format="currency" />
        <KpiCard label="Bajo stock" value={data.kpis.productos_bajo_stock} icon={IconAlertTriangle} format="integer" />
      </div>

      {/* Charts Row 1 */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="lg:col-span-2">
          <VentasPorSedeChart data={data.ventas_por_sede} />
        </div>
        <VentasPorCategoriaChart data={data.ventas_por_categoria} />
      </div>

      {/* Charts Row 2 */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="lg:col-span-2">
          <TendenciaSemanalChart data={data.tendencia_semanal} />
        </div>
        <TopProductosChart data={data.top_productos} />
      </div>

      {/* Stock Alerts */}
      <AlertasStockList alertas={data.alertas_stock} />
    </div>
  );
}
