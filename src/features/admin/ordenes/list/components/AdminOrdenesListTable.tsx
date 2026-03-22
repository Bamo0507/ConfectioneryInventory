"use client";

import Link from "next/link";
import { IconEye } from "@tabler/icons-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { formatCurrency, formatDateTime } from "@/lib/utils";
import { ESTADO_ORDEN_CLASSES } from "@/features/shared/types/orden.type";
import type { Orden } from "@/features/shared/types/orden.type";
import { PaginationControls } from "@/features/admin/shared/components/PaginationControls";

interface Props {
  ordenes: Orden[];
  isLoading: boolean; error: Error | null; refetch: () => void;
  currentPage: number; totalPages: number; pageSize: number; total: number;
  onPageChange: (p: number) => void; onPageSizeChange: (s: number) => void;
}

export function AdminOrdenesListTable({ ordenes, isLoading, error, refetch, currentPage, totalPages, pageSize, total, onPageChange, onPageSizeChange }: Props) {
  if (isLoading) return <div className="space-y-2">{Array.from({ length: 5 }).map((_, i) => <Skeleton key={i} className="h-12 w-full rounded-xl" />)}</div>;
  if (error) return <div className="text-center py-12"><p className="text-destructive text-sm mb-3">Error al cargar órdenes</p><Button variant="outline" size="sm" onClick={refetch}>Reintentar</Button></div>;
  if (ordenes.length === 0) return <p className="text-center text-muted-foreground py-12 text-sm">No se encontraron órdenes</p>;

  return (
    <div className="space-y-3">
      <div className="rounded-xl border border-border overflow-hidden">
        <Table>
          <TableHeader>
            <TableRow className="bg-muted/40 hover:bg-muted/40">
              <TableHead>#Orden</TableHead>
              <TableHead>Fecha</TableHead>
              <TableHead>Sede</TableHead>
              <TableHead>Mesero/a</TableHead>
              <TableHead>Items</TableHead>
              <TableHead className="tabular-nums">Total</TableHead>
              <TableHead>Estado</TableHead>
              <TableHead>Pago</TableHead>
              <TableHead className="w-12" />
            </TableRow>
          </TableHeader>
          <TableBody>
            {ordenes.map((o) => {
              const cls = ESTADO_ORDEN_CLASSES[o.estado];
              return (
                <TableRow key={o._id} className="hover:bg-muted/30">
                  <TableCell className="tabular-nums font-medium text-sm">#{o.numero_orden}</TableCell>
                  <TableCell className="text-xs text-muted-foreground whitespace-nowrap">{formatDateTime(o.created_at)}</TableCell>
                  <TableCell className="text-sm">{o.nombre_sede}</TableCell>
                  <TableCell className="text-sm text-muted-foreground">{o.nombre_usuario}</TableCell>
                  <TableCell className="tabular-nums text-sm">{o.productos.reduce((s, p) => s + p.cantidad, 0)}</TableCell>
                  <TableCell className="tabular-nums font-medium text-sm">{formatCurrency(o.total)}</TableCell>
                  <TableCell>
                    <Badge className={`${cls.bg} ${cls.text} hover:${cls.bg} text-xs`}>{o.estado}</Badge>
                  </TableCell>
                  <TableCell><Badge variant="outline" className="text-xs">{o.metodo_pago}</Badge></TableCell>
                  <TableCell>
                    <Button variant="ghost" size="icon" className="size-8" asChild>
                      <Link href={`/admin/ordenes/${o._id}`}><IconEye className="size-4" /></Link>
                    </Button>
                  </TableCell>
                </TableRow>
              );
            })}
          </TableBody>
        </Table>
      </div>
      <PaginationControls currentPage={currentPage} totalPages={totalPages} pageSize={pageSize} total={total} onPageChange={onPageChange} onPageSizeChange={onPageSizeChange} />
    </div>
  );
}
