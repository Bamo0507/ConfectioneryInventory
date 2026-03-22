"use client";

import { IconSearch, IconX } from "@tabler/icons-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { ProductoCard } from "./ProductoCard";
import { CATEGORIAS_PRODUCTO } from "@/features/shared/types/producto.type";
import type { CategoriaProducto, Producto } from "@/features/shared/types/producto.type";

const TABS: Array<CategoriaProducto | "Todos"> = ["Todos", ...CATEGORIAS_PRODUCTO];

interface ProductoGridProps {
  productos: Producto[];
  isLoading: boolean;
  categoriaFiltro: CategoriaProducto | "Todos";
  onCategoriaChange: (cat: CategoriaProducto | "Todos") => void;
  busqueda: string;
  onBusquedaChange: (v: string) => void;
  getCantidad: (id: string) => number;
  onAdd: (producto: Producto) => void;
}

export function ProductoGrid({
  productos,
  isLoading,
  categoriaFiltro,
  onCategoriaChange,
  busqueda,
  onBusquedaChange,
  getCantidad,
  onAdd,
}: ProductoGridProps) {
  return (
    <div className="flex flex-col h-full gap-3 min-h-0">
      {/* Search */}
      <div className="relative shrink-0">
        <IconSearch className="absolute left-2.5 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
        <Input
          placeholder="Buscar producto..."
          value={busqueda}
          onChange={(e) => onBusquedaChange(e.target.value)}
          className="pl-8 pr-8"
        />
        {busqueda && (
          <button
            onClick={() => onBusquedaChange("")}
            className="absolute right-2.5 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
          >
            <IconX className="size-4" />
          </button>
        )}
      </div>

      {/* Category tabs */}
      <div className="flex gap-1.5 overflow-x-auto pb-1 shrink-0 scrollbar-none">
        {TABS.map((cat) => (
          <Button
            key={cat}
            variant={categoriaFiltro === cat ? "default" : "outline"}
            size="sm"
            onClick={() => onCategoriaChange(cat)}
            className="shrink-0 text-xs h-7 px-3"
          >
            {cat}
          </Button>
        ))}
      </div>

      {/* Grid */}
      <div className="flex-1 overflow-y-auto min-h-0">
        {isLoading ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-2.5">
            {Array.from({ length: 8 }).map((_, i) => (
              <Skeleton key={i} className="aspect-[3/4] rounded-xl" />
            ))}
          </div>
        ) : productos.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-40 text-muted-foreground gap-2">
            <IconSearch className="size-8 opacity-30" />
            <p className="text-sm">No se encontraron productos</p>
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-2.5 pb-2">
            {productos.map((p) => (
              <ProductoCard
                key={p._id}
                producto={p}
                cantidad={getCantidad(p._id)}
                onAdd={() => onAdd(p)}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
