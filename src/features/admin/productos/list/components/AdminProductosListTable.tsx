"use client";

import { IconPencil, IconTrash } from "@tabler/icons-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { formatCurrency } from "@/lib/utils";
import type { Producto } from "@/features/shared/types/producto.type";
import { PaginationControls } from "@/features/admin/shared/components/PaginationControls";

interface Props {
  productos: Producto[];
  isLoading: boolean;
  error: Error | null;
  refetch: () => void;
  currentPage: number;
  totalPages: number;
  pageSize: number;
  total: number;
  onPageChange: (p: number) => void;
  onPageSizeChange: (s: number) => void;
  onEdit: (p: Producto) => void;
  onDelete: (id: string) => void;
}

export function AdminProductosListTable({ productos, isLoading, error, refetch, currentPage, totalPages, pageSize, total, onPageChange, onPageSizeChange, onEdit, onDelete }: Props) {
  if (isLoading) return <div className="space-y-2">{Array.from({ length: 5 }).map((_, i) => <Skeleton key={i} className="h-14 w-full rounded-xl" />)}</div>;
  if (error) return <div className="text-center py-12"><p className="text-destructive text-sm mb-3">Error al cargar productos</p><Button variant="outline" size="sm" onClick={refetch}>Reintentar</Button></div>;
  if (productos.length === 0) return <p className="text-center text-muted-foreground py-12 text-sm">No se encontraron productos</p>;

  return (
    <div className="space-y-3">
      <div className="rounded-xl border border-border overflow-hidden">
        <Table>
          <TableHeader>
            <TableRow className="bg-muted/40 hover:bg-muted/40">
              <TableHead>Producto</TableHead>
              <TableHead>Categoría</TableHead>
              <TableHead className="tabular-nums">Precio</TableHead>
              <TableHead className="tabular-nums">Costo</TableHead>
              <TableHead className="tabular-nums">Margen</TableHead>
              <TableHead>Stock mín.</TableHead>
              <TableHead>Estado</TableHead>
              <TableHead className="w-20" />
            </TableRow>
          </TableHeader>
          <TableBody>
            {productos.map((p) => {
              const margen = ((p.precio_unitario - p.costo) / p.precio_unitario * 100).toFixed(1);
              return (
                <TableRow key={p._id} className="hover:bg-muted/30">
                  <TableCell>
                    <div className="flex items-center gap-3">
                      {p.imagen_url ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img src={p.imagen_url} alt={p.nombre} className="size-10 rounded-lg object-cover img-outline shrink-0" />
                      ) : (
                        <div className="size-10 rounded-lg bg-muted shrink-0" />
                      )}
                      <div className="min-w-0">
                        <p className="font-medium text-sm truncate">{p.nombre}</p>
                        {p.nombre_japones && <p className="text-xs text-muted-foreground">{p.nombre_japones}</p>}
                      </div>
                    </div>
                  </TableCell>
                  <TableCell><Badge variant="secondary" className="text-xs">{p.categoria}</Badge></TableCell>
                  <TableCell className="tabular-nums text-sm">{formatCurrency(p.precio_unitario)}</TableCell>
                  <TableCell className="tabular-nums text-sm text-muted-foreground">{formatCurrency(p.costo)}</TableCell>
                  <TableCell className="tabular-nums text-sm text-green-700 font-medium">{margen}%</TableCell>
                  <TableCell className="tabular-nums text-sm">{p.stock_minimo}</TableCell>
                  <TableCell>
                    <Badge className={p.activo ? "bg-green-100 text-green-800 hover:bg-green-100" : "bg-muted text-muted-foreground hover:bg-muted"}>
                      {p.activo ? "Activo" : "Inactivo"}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <div className="flex gap-1">
                      <Button variant="ghost" size="icon" className="size-8" onClick={() => onEdit(p)}>
                        <IconPencil className="size-4" />
                      </Button>
                      <Button variant="ghost" size="icon" className="size-8 text-destructive hover:text-destructive" onClick={() => onDelete(p._id)}>
                        <IconTrash className="size-4" />
                      </Button>
                    </div>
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
