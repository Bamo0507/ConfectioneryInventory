"use client";

import { IconEye, IconClipboardList } from "@tabler/icons-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { formatCurrency, formatDateTime } from "@/lib/utils";
import { ESTADO_ORDEN_CLASSES } from "@/features/shared/types/orden.type";
import type { Orden } from "@/features/shared/types/orden.type";

interface PosHistorialTableProps {
  ordenes: Orden[];
  isLoading: boolean;
  error: Error | null;
  onRefetch: () => void;
  onVerDetalle: (id: string) => void;
}

export function PosHistorialTable({
  ordenes,
  isLoading,
  error,
  onRefetch,
  onVerDetalle,
}: PosHistorialTableProps) {
  if (isLoading) {
    return (
      <div className="space-y-2">
        {Array.from({ length: 8 }).map((_, i) => (
          <Skeleton key={i} className="h-12 w-full rounded-xl" />
        ))}
      </div>
    );
  }

  if (error) {
    return (
      <div className="text-center py-12">
        <p className="text-destructive text-sm mb-3">Error al cargar historial</p>
        <Button variant="outline" size="sm" onClick={onRefetch}>Reintentar</Button>
      </div>
    );
  }

  if (ordenes.length === 0) {
    return (
      <div className="flex flex-col items-center py-16 gap-2 text-muted-foreground">
        <IconClipboardList className="size-10 opacity-30" />
        <p className="text-sm">No hay órdenes registradas</p>
      </div>
    );
  }

  return (
    <div className="rounded-xl border border-border overflow-hidden">
      <Table>
        <TableHeader>
          <TableRow className="bg-muted/40 hover:bg-muted/40">
            <TableHead>Orden</TableHead>
            <TableHead>Fecha</TableHead>
            <TableHead>Productos</TableHead>
            <TableHead>Método</TableHead>
            <TableHead className="tabular-nums">Total</TableHead>
            <TableHead>Estado</TableHead>
            <TableHead className="w-12" />
          </TableRow>
        </TableHeader>
        <TableBody>
          {ordenes.map((o) => (
            <TableRow key={o._id} className="hover:bg-muted/30">
              <TableCell className="font-semibold text-sm">#{o.numero_orden}</TableCell>
              <TableCell className="text-sm text-muted-foreground">{formatDateTime(o.created_at)}</TableCell>
              <TableCell className="text-sm text-muted-foreground">{o.productos.length} ítem(s)</TableCell>
              <TableCell className="text-sm">{o.metodo_pago}</TableCell>
              <TableCell className="tabular-nums font-medium text-sm">{formatCurrency(o.total)}</TableCell>
              <TableCell>
                <Badge className={`${ESTADO_ORDEN_CLASSES[o.estado].bg} ${ESTADO_ORDEN_CLASSES[o.estado].text} hover:${ESTADO_ORDEN_CLASSES[o.estado].bg}`}>
                  {o.estado}
                </Badge>
              </TableCell>
              <TableCell>
                <Button variant="ghost" size="icon" className="size-8" onClick={() => onVerDetalle(o._id)}>
                  <IconEye className="size-4" />
                </Button>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
