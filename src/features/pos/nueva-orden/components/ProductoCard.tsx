"use client";

import { IconPlus } from "@tabler/icons-react";
import { Badge } from "@/components/ui/badge";
import { formatCurrency } from "@/lib/utils";
import type { Producto } from "@/features/shared/types/producto.type";

interface ProductoCardProps {
  producto: Producto;
  cantidad: number;
  onAdd: () => void;
}

export function ProductoCard({ producto, cantidad, onAdd }: ProductoCardProps) {
  const hasQty = cantidad > 0;

  return (
    <button
      type="button"
      onClick={onAdd}
      className={[
        "relative flex flex-col rounded-xl border transition-all duration-150 active:scale-95 text-left w-full overflow-hidden",
        "bg-card hover:border-primary/50 hover:shadow-md",
        hasQty ? "border-primary shadow-sm" : "border-border",
      ].join(" ")}
    >
      {/* Quantity badge */}
      {hasQty && (
        <span className="absolute top-2 right-2 z-10 flex size-6 items-center justify-center rounded-full bg-primary text-primary-foreground text-xs font-bold shadow">
          {cantidad}
        </span>
      )}

      {/* Image / placeholder */}
      <div className="relative aspect-[4/3] w-full bg-muted/40 overflow-hidden">
        {producto.imagen_url ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={producto.imagen_url}
            alt={producto.nombre}
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="flex h-full items-center justify-center">
            <span className="text-3xl select-none opacity-30">🌸</span>
          </div>
        )}
      </div>

      {/* Info */}
      <div className="flex flex-col gap-1 p-2.5">
        <p className="text-xs font-semibold leading-tight line-clamp-2">{producto.nombre}</p>
        <div className="flex items-center justify-between gap-1">
          <span className="text-xs font-bold text-primary">{formatCurrency(producto.precio_unitario)}</span>
          <span className="flex size-5 items-center justify-center rounded-full bg-primary/15 text-primary">
            <IconPlus className="size-3" />
          </span>
        </div>
        {producto.categoria && (
          <Badge variant="secondary" className="w-fit text-[10px] px-1.5 py-0">
            {producto.categoria}
          </Badge>
        )}
      </div>
    </button>
  );
}
