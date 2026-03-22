"use client";

import { IconShoppingCart, IconTrash } from "@tabler/icons-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Skeleton } from "@/components/ui/skeleton";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { formatCurrency, formatDateTime } from "@/lib/utils";
import { ESTADO_ORDEN_CLASSES } from "@/features/shared/types/orden.type";
import type { Orden } from "@/features/shared/types/orden.type";

interface PosOrdenDetailDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  orden: Orden | undefined;
  isLoading: boolean;
  onCancelar: (id: string) => void;
  isCancelando: boolean;
}

export function PosOrdenDetailDialog({
  open,
  onOpenChange,
  orden,
  isLoading,
  onCancelar,
  isCancelando,
}: PosOrdenDetailDialogProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-lg">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <IconShoppingCart className="size-5 text-primary" />
            Detalle de orden
          </DialogTitle>
        </DialogHeader>

        {isLoading ? (
          <div className="space-y-3">
            <Skeleton className="h-6 w-40" />
            <Skeleton className="h-32 rounded-xl" />
          </div>
        ) : !orden ? (
          <p className="text-sm text-muted-foreground py-8 text-center">Orden no encontrada</p>
        ) : (
          <div className="space-y-4">
            {/* Meta */}
            <div className="grid grid-cols-2 gap-3 text-sm">
              <div>
                <p className="text-xs text-muted-foreground">Número de orden</p>
                <p className="font-semibold">#{orden.numero_orden}</p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Estado</p>
                <Badge className={`${ESTADO_ORDEN_CLASSES[orden.estado].bg} ${ESTADO_ORDEN_CLASSES[orden.estado].text}`}>
                  {orden.estado}
                </Badge>
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Fecha</p>
                <p>{formatDateTime(orden.created_at)}</p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Método de pago</p>
                <p>{orden.metodo_pago}</p>
              </div>
            </div>

            <Separator />

            {/* Products */}
            <div className="rounded-xl border border-border overflow-hidden">
              <Table>
                <TableHeader>
                  <TableRow className="bg-muted/40 hover:bg-muted/40">
                    <TableHead>Producto</TableHead>
                    <TableHead className="tabular-nums text-right">Cant.</TableHead>
                    <TableHead className="tabular-nums text-right">Precio</TableHead>
                    <TableHead className="tabular-nums text-right">Subtotal</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {orden.productos.map((p, i) => (
                    <TableRow key={i} className="hover:bg-muted/30">
                      <TableCell className="text-sm">{p.nombre}</TableCell>
                      <TableCell className="tabular-nums text-right text-sm">{p.cantidad}</TableCell>
                      <TableCell className="tabular-nums text-right text-sm">{formatCurrency(p.precio_unitario)}</TableCell>
                      <TableCell className="tabular-nums text-right text-sm font-medium">{formatCurrency(p.subtotal)}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>

            {/* Total */}
            <div className="flex justify-between items-center font-semibold">
              <span>Total</span>
              <span className="text-lg tabular-nums text-primary">{formatCurrency(orden.total)}</span>
            </div>

            {/* Cancel */}
            {orden.estado === "Completada" && (
              <Button
                variant="destructive"
                className="w-full"
                onClick={() => onCancelar(orden._id)}
                disabled={isCancelando}
              >
                <IconTrash className="size-4 mr-1.5" />
                {isCancelando ? "Cancelando..." : "Cancelar orden"}
              </Button>
            )}
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}
