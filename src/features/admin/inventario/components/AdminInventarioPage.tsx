"use client";

import { useState } from "react";
import { IconSearch, IconAdjustments } from "@tabler/icons-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useAdminInventario } from "../hooks/useAdminInventario";
import { InventarioGrid } from "./InventarioGrid";
import { MovimientosTable } from "./MovimientosTable";
import { AjusteInventarioDialog } from "./AjusteInventarioDialog";
import type { AjusteInventarioInput } from "@/features/shared/types/inventario.type";

export function AdminInventarioPage() {
  const inv = useAdminInventario();
  const [ajusteOpen, setAjusteOpen] = useState(false);

  function handleAjustar(data: AjusteInventarioInput) {
    inv.ajustar(data, { onSuccess: () => setAjusteOpen(false) });
  }

  return (
    <div className="space-y-6 px-2 py-2 md:px-4 xl:px-8">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold tracking-tight">Inventario</h1>
        <Button onClick={() => setAjusteOpen(true)} variant="outline" className="press-scale">
          <IconAdjustments className="size-4 mr-1.5" />Ajustar stock
        </Button>
      </div>

      <Tabs value={inv.activeTab} onValueChange={(v) => inv.setActiveTab(v as "stock" | "movimientos")}>
        <div className="flex flex-col sm:flex-row gap-3 items-start sm:items-center justify-between">
          <TabsList>
            <TabsTrigger value="stock">Stock actual</TabsTrigger>
            <TabsTrigger value="movimientos">Movimientos</TabsTrigger>
          </TabsList>
          <div className="flex gap-2">
            <Select value={inv.sedeId ?? "all"} onValueChange={(v) => inv.setSedeId(v === "all" ? undefined : v)}>
              <SelectTrigger className="w-44 h-8 text-sm">
                <SelectValue placeholder="Todas las sedes" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Todas las sedes</SelectItem>
                {inv.sedes.map((s) => <SelectItem key={s._id} value={s._id}>{s.nombre}</SelectItem>)}
              </SelectContent>
            </Select>
            {inv.activeTab === "stock" && (
              <div className="relative">
                <IconSearch className="absolute left-2.5 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
                <Input placeholder="Buscar..." value={inv.search} onChange={(e) => inv.setSearch(e.target.value)} className="pl-8 w-44 h-8 text-sm" />
              </div>
            )}
          </div>
        </div>

        <TabsContent value="stock" className="mt-4">
          <InventarioGrid
            inventario={inv.inventario}
            isLoading={inv.isLoadingStock}
            error={inv.stockError}
            refetch={inv.refetchStock}
            onAjustar={() => setAjusteOpen(true)}
          />
        </TabsContent>

        <TabsContent value="movimientos" className="mt-4">
          <MovimientosTable
            movimientos={inv.movimientos}
            isLoading={inv.isLoadingMov}
            error={inv.movError}
            refetch={inv.refetchMov}
            currentPage={inv.movPage}
            totalPages={inv.movTotalPages}
            pageSize={inv.movPageSize}
            total={inv.movTotal}
            onPageChange={inv.setMovPage}
            onPageSizeChange={() => {}}
          />
        </TabsContent>
      </Tabs>

      <AjusteInventarioDialog open={ajusteOpen} onOpenChange={setAjusteOpen} onSave={handleAjustar} isPending={inv.isAjustando} />
    </div>
  );
}
