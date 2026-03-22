"use client";

import { useRef } from "react";
import { IconPrinter, IconCheck, IconX } from "@tabler/icons-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { formatCurrency, formatDateTime } from "@/lib/utils";
import type { Orden } from "@/features/shared/types/orden.type";

interface ReciboDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  orden: Orden | null;
}

export function ReciboDialog({ open, onOpenChange, orden }: ReciboDialogProps) {
  const reciboRef = useRef<HTMLDivElement>(null);

  function handlePrint() {
    if (!reciboRef.current) return;
    const printContents = reciboRef.current.innerHTML;
    const w = window.open("", "_blank", "width=400,height=600");
    if (!w) return;
    w.document.write(`
      <html>
        <head>
          <title>Recibo #${orden?.numero_orden}</title>
          <style>
            * { margin: 0; padding: 0; box-sizing: border-box; }
            body { font-family: monospace; font-size: 12px; padding: 8px; width: 80mm; }
            .center { text-align: center; }
            .bold { font-weight: bold; }
            .row { display: flex; justify-content: space-between; padding: 2px 0; }
            hr { border: none; border-top: 1px dashed #000; margin: 6px 0; }
            .total { font-size: 14px; font-weight: bold; }
          </style>
        </head>
        <body>${printContents}</body>
      </html>
    `);
    w.document.close();
    w.focus();
    w.print();
    w.close();
  }

  if (!orden) return null;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-sm">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <span className="flex size-7 items-center justify-center rounded-full bg-green-100">
              <IconCheck className="size-4 text-green-700" />
            </span>
            Orden completada
          </DialogTitle>
        </DialogHeader>

        {/* Receipt preview */}
        <div ref={reciboRef} className="bg-muted/30 rounded-xl p-4 font-mono text-xs space-y-2 max-h-80 overflow-y-auto">
          <div className="center text-center space-y-0.5">
            <p className="bold font-bold text-sm">Sakura Pastelería</p>
            <p className="text-muted-foreground">{orden.nombre_sede}</p>
            <p className="text-muted-foreground">{formatDateTime(orden.created_at)}</p>
          </div>

          <Separator className="my-2 border-dashed" />

          <div className="space-y-1">
            {orden.productos.map((p, i) => (
              <div key={i} className="flex justify-between gap-2">
                <span className="flex-1 truncate">{p.cantidad}x {p.nombre}</span>
                <span className="tabular-nums shrink-0">{formatCurrency(p.subtotal)}</span>
              </div>
            ))}
          </div>

          <Separator className="my-2 border-dashed" />

          <div className="flex justify-between font-bold">
            <span>TOTAL</span>
            <span className="tabular-nums">{formatCurrency(orden.total)}</span>
          </div>
          <div className="flex justify-between text-muted-foreground">
            <span>Pago</span>
            <span>{orden.metodo_pago}</span>
          </div>
          <div className="flex justify-between text-muted-foreground">
            <span>Cajero</span>
            <span className="truncate ml-2 text-right">{orden.nombre_usuario}</span>
          </div>

          <Separator className="my-2 border-dashed" />

          <p className="text-center text-muted-foreground">Orden #{orden.numero_orden}</p>
          <p className="text-center text-muted-foreground">Gracias por su visita</p>
        </div>

        {/* Actions */}
        <div className="flex gap-2">
          <Button variant="outline" className="flex-1" onClick={handlePrint}>
            <IconPrinter className="size-4 mr-1.5" />
            Imprimir
          </Button>
          <Button className="flex-1 press-scale" onClick={() => onOpenChange(false)}>
            <IconX className="size-4 mr-1.5" />
            Cerrar
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
