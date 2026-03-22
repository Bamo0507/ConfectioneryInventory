"use client";

import { IconMinus, IconPlus, IconTrash, IconShoppingCart, IconCreditCard, IconCash, IconTransfer } from "@tabler/icons-react";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { formatCurrency } from "@/lib/utils";
import { METODOS_PAGO } from "@/features/shared/types/orden.type";
import type { MetodoPago } from "@/features/shared/types/orden.type";
import type { LineaOrden } from "../hooks/usePosNuevaOrden";

const METODO_ICONS: Record<MetodoPago, React.ReactNode> = {
  Efectivo: <IconCash className="size-4" />,
  Tarjeta: <IconCreditCard className="size-4" />,
  Transferencia: <IconTransfer className="size-4" />,
};

interface OrdenResumenProps {
  lineas: LineaOrden[];
  metodoPago: MetodoPago;
  subtotal: number;
  totalItems: number;
  isConfirmando: boolean;
  onCantidad: (id: string, delta: number) => void;
  onEliminar: (id: string) => void;
  onMetodoPago: (m: MetodoPago) => void;
  onLimpiar: () => void;
  onConfirmar: () => void;
}

export function OrdenResumen({
  lineas,
  metodoPago,
  subtotal,
  totalItems,
  isConfirmando,
  onCantidad,
  onEliminar,
  onMetodoPago,
  onLimpiar,
  onConfirmar,
}: OrdenResumenProps) {
  const isEmpty = lineas.length === 0;

  return (
    <div className="flex flex-col h-full bg-card rounded-xl border border-border overflow-hidden">
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-3 border-b border-border shrink-0">
        <div className="flex items-center gap-2">
          <IconShoppingCart className="size-4 text-primary" />
          <span className="font-semibold text-sm">Orden actual</span>
          {totalItems > 0 && (
            <span className="flex size-5 items-center justify-center rounded-full bg-primary text-primary-foreground text-[10px] font-bold">
              {totalItems}
            </span>
          )}
        </div>
        {!isEmpty && (
          <Button variant="ghost" size="sm" onClick={onLimpiar} className="text-xs text-muted-foreground h-7 px-2">
            Limpiar
          </Button>
        )}
      </div>

      {/* Lines */}
      <div className="flex-1 overflow-y-auto min-h-0 px-3 py-2">
        {isEmpty ? (
          <div className="flex flex-col items-center justify-center h-full gap-3 py-12 text-muted-foreground">
            <IconShoppingCart className="size-10 opacity-20" />
            <p className="text-sm text-center">Toca un producto para agregarlo a la orden</p>
          </div>
        ) : (
          <ul className="space-y-2">
            {lineas.map((linea) => (
              <li key={linea.producto._id} className="flex items-center gap-2 py-1">
                {/* Info */}
                <div className="flex-1 min-w-0">
                  <p className="text-xs font-medium leading-tight truncate">{linea.producto.nombre}</p>
                  <p className="text-xs text-muted-foreground tabular-nums">
                    {formatCurrency(linea.producto.precio_unitario)} c/u
                  </p>
                </div>
                {/* Qty controls */}
                <div className="flex items-center gap-1 shrink-0">
                  <button
                    onClick={() => onCantidad(linea.producto._id, -1)}
                    className="flex size-6 items-center justify-center rounded-full border border-border hover:bg-muted active:scale-95 transition-all"
                  >
                    <IconMinus className="size-3" />
                  </button>
                  <span className="w-5 text-center text-xs font-semibold tabular-nums">{linea.cantidad}</span>
                  <button
                    onClick={() => onCantidad(linea.producto._id, 1)}
                    className="flex size-6 items-center justify-center rounded-full border border-primary/50 bg-primary/10 hover:bg-primary/20 active:scale-95 transition-all"
                  >
                    <IconPlus className="size-3 text-primary" />
                  </button>
                </div>
                {/* Subtotal + delete */}
                <div className="flex items-center gap-1.5 shrink-0">
                  <span className="text-xs font-semibold tabular-nums w-14 text-right">
                    {formatCurrency(linea.producto.precio_unitario * linea.cantidad)}
                  </span>
                  <button
                    onClick={() => onEliminar(linea.producto._id)}
                    className="text-muted-foreground hover:text-destructive transition-colors"
                  >
                    <IconTrash className="size-3.5" />
                  </button>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>

      {/* Footer */}
      {!isEmpty && (
        <div className="shrink-0 border-t border-border px-4 py-3 space-y-3">
          <Separator />
          {/* Total */}
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium">Total</span>
            <span className="text-lg font-bold text-primary tabular-nums">{formatCurrency(subtotal)}</span>
          </div>

          {/* Payment method */}
          <div className="space-y-1.5">
            <p className="text-xs text-muted-foreground">Método de pago</p>
            <div className="grid grid-cols-3 gap-1.5">
              {METODOS_PAGO.map((m) => (
                <button
                  key={m}
                  type="button"
                  onClick={() => onMetodoPago(m)}
                  className={[
                    "flex flex-col items-center gap-1 rounded-lg border py-2 px-1 text-xs transition-all active:scale-95",
                    metodoPago === m
                      ? "border-primary bg-primary/10 text-primary font-medium"
                      : "border-border hover:border-primary/40",
                  ].join(" ")}
                >
                  {METODO_ICONS[m]}
                  <span className="text-[10px] leading-tight text-center">{m}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Confirm button */}
          <Button
            onClick={onConfirmar}
            disabled={isEmpty || isConfirmando}
            className="w-full press-scale font-semibold"
            size="lg"
          >
            {isConfirmando ? "Procesando..." : `Cobrar ${formatCurrency(subtotal)}`}
          </Button>
        </div>
      )}
    </div>
  );
}
