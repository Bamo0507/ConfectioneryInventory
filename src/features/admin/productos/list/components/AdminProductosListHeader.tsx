"use client";

import { IconSearch, IconX, IconPlus } from "@tabler/icons-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  Select, SelectContent, SelectItem, SelectTrigger, SelectValue,
} from "@/components/ui/select";
import { CATEGORIAS_PRODUCTO } from "@/features/shared/types/producto.type";

interface AdminProductosListHeaderProps {
  search: string;
  onSearchChange: (v: string) => void;
  categoria: string | undefined;
  onCategoriaChange: (v: string | undefined) => void;
  hasFilters: boolean;
  onClearFilters: () => void;
  onNew: () => void;
}

export function AdminProductosListHeader({
  search, onSearchChange, categoria, onCategoriaChange, hasFilters, onClearFilters, onNew,
}: AdminProductosListHeaderProps) {
  return (
    <div className="flex flex-col sm:flex-row gap-3 items-start sm:items-center justify-between">
      <div className="flex flex-wrap gap-2 flex-1">
        <div className="relative">
          <IconSearch className="absolute left-2.5 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
          <Input
            placeholder="Buscar producto..."
            value={search}
            onChange={(e) => onSearchChange(e.target.value)}
            className="pl-8 w-52"
          />
        </div>
        <Select value={categoria ?? "all"} onValueChange={(v) => onCategoriaChange(v === "all" ? undefined : v)}>
          <SelectTrigger className="w-36">
            <SelectValue placeholder="Categoría" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Todas</SelectItem>
            {CATEGORIAS_PRODUCTO.map((c) => <SelectItem key={c} value={c}>{c}</SelectItem>)}
          </SelectContent>
        </Select>
        {hasFilters && (
          <Button variant="ghost" size="sm" onClick={onClearFilters} className="text-muted-foreground">
            <IconX className="size-4 mr-1" />Limpiar
          </Button>
        )}
      </div>
      <Button onClick={onNew} className="press-scale shrink-0">
        <IconPlus className="size-4 mr-1.5" />Nuevo Producto
      </Button>
    </div>
  );
}
