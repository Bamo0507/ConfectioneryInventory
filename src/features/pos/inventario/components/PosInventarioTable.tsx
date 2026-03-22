"use client";

import { IconSearch, IconX, IconPackage } from "@tabler/icons-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { getStockStatus, STOCK_STATUS_CLASSES } from "@/features/shared/types/producto.type";
import type { InventarioSede } from "@/features/shared/types/inventario.type";

interface PosInventarioTableProps {
  inventario: InventarioSede[];
  isLoading: boolean;
  error: Error | null;
  onRefetch: () => void;
  busqueda: string;
  onBusqueda: (v: string) => void;
}

export function PosInventarioTable({
  inventario,
  isLoading,
  error,
  onRefetch,
  busqueda,
  onBusqueda,
}: PosInventarioTableProps) {
  return (
    <div className="space-y-4">
      {/* Search */}
      <div className="relative max-w-sm">
        <IconSearch className="absolute left-2.5 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
        <Input
          placeholder="Buscar producto..."
          value={busqueda}
          onChange={(e) => onBusqueda(e.target.value)}
          className="pl-8 pr-8"
        />
        {busqueda && (
          <button
            onClick={() => onBusqueda("")}
            className="absolute right-2.5 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
          >
            <IconX className="size-4" />
          </button>
        )}
      </div>

      {/* Table */}
      {isLoading ? (
        <div className="space-y-2">
          {Array.from({ length: 8 }).map((_, i) => (
            <Skeleton key={i} className="h-12 w-full rounded-xl" />
          ))}
        </div>
      ) : error ? (
        <div className="text-center py-12">
          <p className="text-destructive text-sm mb-3">Error al cargar inventario</p>
          <Button variant="outline" size="sm" onClick={onRefetch}>Reintentar</Button>
        </div>
      ) : inventario.length === 0 ? (
        <div className="flex flex-col items-center py-16 gap-2 text-muted-foreground">
          <IconPackage className="size-10 opacity-30" />
          <p className="text-sm">No hay productos en inventario</p>
        </div>
      ) : (
        <div className="rounded-xl border border-border overflow-hidden">
          <Table>
            <TableHeader>
              <TableRow className="bg-muted/40 hover:bg-muted/40">
                <TableHead>Producto</TableHead>
                <TableHead>Categoría</TableHead>
                <TableHead className="tabular-nums">Stock disponible</TableHead>
                <TableHead>Estado</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {inventario.map((item) => {
                const status = getStockStatus(item.cantidad, item.producto?.stock_minimo ?? 5);
                const cls = STOCK_STATUS_CLASSES[status];
                return (
                  <TableRow key={item._id} className="hover:bg-muted/30">
                    <TableCell className="font-medium text-sm">{item.producto?.nombre ?? "—"}</TableCell>
                    <TableCell className="text-sm text-muted-foreground">{item.producto?.categoria ?? "—"}</TableCell>
                    <TableCell className="tabular-nums text-sm font-semibold">{item.cantidad}</TableCell>
                    <TableCell>
                      <Badge className={`${cls.bg} ${cls.text} hover:${cls.bg}`}>
                        {status === "normal" ? "Disponible" : status === "bajo" ? "Stock bajo" : "Sin stock"}
                      </Badge>
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </div>
      )}
    </div>
  );
}
