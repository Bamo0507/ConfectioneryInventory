"use client";

import { PosInventarioTable } from "./PosInventarioTable";
import { usePosInventario } from "../hooks/usePosInventario";

export function PosInventarioPage() {
  const inv = usePosInventario();

  return (
    <div className="space-y-6 px-2 py-2 md:px-4 xl:px-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Mi inventario</h1>
        <p className="text-sm text-muted-foreground mt-1">Stock disponible en tu sede (solo lectura)</p>
      </div>

      <PosInventarioTable
        inventario={inv.inventario}
        isLoading={inv.isLoading}
        error={inv.error}
        onRefetch={inv.refetch}
        busqueda={inv.busqueda}
        onBusqueda={inv.setBusqueda}
      />
    </div>
  );
}
