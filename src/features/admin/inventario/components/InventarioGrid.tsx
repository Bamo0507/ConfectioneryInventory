"use client";

import { IconBox } from "@tabler/icons-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { getStockStatus, STOCK_STATUS_LABELS, STOCK_STATUS_CLASSES } from "@/features/shared/types/producto.type";
import type { InventarioSede } from "@/features/shared/types/inventario.type";

interface InventarioGridProps {
  inventario: InventarioSede[];
  isLoading: boolean;
  error: Error | null;
  refetch: () => void;
  onAjustar: () => void;
}

export function InventarioGrid({ inventario, isLoading, error, refetch, onAjustar: _onAjustar }: InventarioGridProps) {
  if (isLoading) return <div className="space-y-2">{Array.from({ length: 6 }).map((_, i) => <Skeleton key={i} className="h-12 w-full rounded-xl" />)}</div>;
  if (error) return <div className="text-center py-12"><p className="text-destructive text-sm mb-3">Error al cargar inventario</p><Button variant="outline" size="sm" onClick={refetch}>Reintentar</Button></div>;
  if (inventario.length === 0) return (
    <div className="flex flex-col items-center py-16 gap-2 text-muted-foreground">
      <IconBox className="size-10 opacity-30" />
      <p className="text-sm">Sin registros de inventario</p>
    </div>
  );

  return (
    <div className="rounded-xl border border-border overflow-hidden">
      <Table>
        <TableHeader>
          <TableRow className="bg-muted/40 hover:bg-muted/40">
            <TableHead>Producto</TableHead>
            <TableHead>Categoría</TableHead>
            <TableHead>Sede</TableHead>
            <TableHead className="tabular-nums">Cantidad</TableHead>
            <TableHead>Mínimo</TableHead>
            <TableHead>Estado</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {inventario.map((item) => {
            const status = getStockStatus(item.cantidad, item.producto?.stock_minimo ?? 0);
            const cls = STOCK_STATUS_CLASSES[status];
            return (
              <TableRow key={item._id} className="hover:bg-muted/30">
                <TableCell>
                  <p className="font-medium text-sm">{item.producto?.nombre ?? "—"}</p>
                  {item.producto?.nombre_japones && <p className="text-xs text-muted-foreground">{item.producto.nombre_japones}</p>}
                </TableCell>
                <TableCell><Badge variant="secondary" className="text-xs">{item.producto?.categoria ?? "—"}</Badge></TableCell>
                <TableCell className="text-sm text-muted-foreground">{item.sede?.nombre ?? "—"}</TableCell>
                <TableCell className="tabular-nums font-medium">{item.cantidad}</TableCell>
                <TableCell className="tabular-nums text-sm text-muted-foreground">{item.producto?.stock_minimo ?? "—"}</TableCell>
                <TableCell>
                  <Badge className={`${cls.bg} ${cls.text} hover:${cls.bg} text-xs`}>{STOCK_STATUS_LABELS[status]}</Badge>
                </TableCell>
              </TableRow>
            );
          })}
        </TableBody>
      </Table>
    </div>
  );
}
