"use client";

import { PosHistorialTable } from "./PosHistorialTable";
import { PosOrdenDetailDialog } from "./PosOrdenDetailDialog";
import { PaginationControls } from "@/features/admin/shared/components/PaginationControls";
import { usePosHistorial } from "../hooks/usePosHistorial";

export function PosHistorialPage() {
  const h = usePosHistorial();

  return (
    <div className="space-y-6 px-2 py-2 md:px-4 xl:px-8">
      <h1 className="text-2xl font-bold tracking-tight">Historial de órdenes</h1>

      <PosHistorialTable
        ordenes={h.ordenes}
        isLoading={h.isLoading}
        error={h.error}
        onRefetch={h.refetch}
        onVerDetalle={h.setDetalleOrdenId}
      />

      {h.ordenes.length > 0 && (
        <PaginationControls
          currentPage={h.currentPage}
          totalPages={h.totalPages}
          pageSize={h.pageSize}
          total={h.total}
          onPageChange={h.onPageChange}
          onPageSizeChange={h.onPageSizeChange}
        />
      )}

      <PosOrdenDetailDialog
        open={Boolean(h.detalleOrdenId)}
        onOpenChange={(open) => { if (!open) h.setDetalleOrdenId(null); }}
        orden={h.detalleOrden}
        isLoading={h.loadingDetalle}
        onCancelar={h.cancelar}
        isCancelando={h.isCancelando}
      />
    </div>
  );
}
