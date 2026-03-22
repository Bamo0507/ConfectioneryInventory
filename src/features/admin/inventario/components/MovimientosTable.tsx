"use client";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { formatDateTime } from "@/lib/utils";
import { TIPO_MOVIMIENTO_LABELS } from "@/features/shared/types/inventario.type";
import type { MovimientoInventario } from "@/features/shared/types/inventario.type";
import { PaginationControls } from "@/features/admin/shared/components/PaginationControls";

interface MovimientosTableProps {
  movimientos: MovimientoInventario[];
  isLoading: boolean;
  error: Error | null;
  refetch: () => void;
  currentPage: number; totalPages: number; pageSize: number; total: number;
  onPageChange: (p: number) => void; onPageSizeChange: (s: number) => void;
}

const TIPO_COLORS: Record<string, string> = {
  Compra: "bg-green-100 text-green-800",
  Venta: "bg-blue-100 text-blue-800",
  Merma: "bg-red-100 text-red-800",
  Transferencia_entrada: "bg-purple-100 text-purple-800",
  Transferencia_salida: "bg-orange-100 text-orange-800",
  Ajuste: "bg-gray-100 text-gray-800",
};

export function MovimientosTable({ movimientos, isLoading, error, refetch, currentPage, totalPages, pageSize, total, onPageChange, onPageSizeChange }: MovimientosTableProps) {
  if (isLoading) return <div className="space-y-2">{Array.from({ length: 5 }).map((_, i) => <Skeleton key={i} className="h-12 w-full rounded-xl" />)}</div>;
  if (error) return <div className="text-center py-12"><p className="text-destructive text-sm mb-3">Error</p><Button variant="outline" size="sm" onClick={refetch}>Reintentar</Button></div>;
  if (movimientos.length === 0) return <p className="text-center text-muted-foreground py-12 text-sm">Sin movimientos registrados</p>;

  return (
    <div className="space-y-3">
      <div className="rounded-xl border border-border overflow-hidden">
        <Table>
          <TableHeader>
            <TableRow className="bg-muted/40 hover:bg-muted/40">
              <TableHead>Fecha</TableHead>
              <TableHead>Producto</TableHead>
              <TableHead>Sede</TableHead>
              <TableHead>Tipo</TableHead>
              <TableHead className="tabular-nums">Cantidad</TableHead>
              <TableHead>Motivo</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {movimientos.map((m) => (
              <TableRow key={m._id} className="hover:bg-muted/30">
                <TableCell className="text-xs text-muted-foreground whitespace-nowrap">{formatDateTime(m.created_at)}</TableCell>
                <TableCell className="text-sm font-medium">{m.nombre_producto ?? "—"}</TableCell>
                <TableCell className="text-sm text-muted-foreground">{m.nombre_sede ?? "—"}</TableCell>
                <TableCell>
                  <Badge className={`${TIPO_COLORS[m.tipo] ?? "bg-gray-100 text-gray-800"} hover:opacity-90 text-xs`}>
                    {TIPO_MOVIMIENTO_LABELS[m.tipo]}
                  </Badge>
                </TableCell>
                <TableCell className={`tabular-nums font-medium text-sm ${m.cantidad > 0 ? "text-green-700" : "text-red-600"}`}>
                  {m.cantidad > 0 ? `+${m.cantidad}` : m.cantidad}
                </TableCell>
                <TableCell className="text-xs text-muted-foreground max-w-[200px] truncate">{m.motivo}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
      <PaginationControls currentPage={currentPage} totalPages={totalPages} pageSize={pageSize} total={total} onPageChange={onPageChange} onPageSizeChange={onPageSizeChange} />
    </div>
  );
}
