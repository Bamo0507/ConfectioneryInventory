"use client";

import { IconSearch, IconX } from "@tabler/icons-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { ESTADOS_ORDEN, type EstadoOrden } from "@/features/shared/types/orden.type";
import { useAdminOrdenesList } from "../hooks/useAdminOrdenesList";
import { AdminOrdenesListTable } from "./AdminOrdenesListTable";

export function AdminOrdenesListPage() {
  const list = useAdminOrdenesList();

  return (
    <div className="space-y-6 px-2 py-2 md:px-4 xl:px-8">
      <h1 className="text-2xl font-bold tracking-tight">Ordenes</h1>
      <div className="flex flex-wrap gap-2 items-center">
        <div className="relative">
          <IconSearch className="absolute left-2.5 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
          <Input placeholder="Buscar por #orden o mesero..." value={list.search} onChange={(e) => list.setSearch(e.target.value)} className="pl-8 w-56" />
        </div>
        <Select value={list.sedeId ?? "all"} onValueChange={(v) => list.setSedeId(v === "all" ? undefined : v)}>
          <SelectTrigger className="w-44"><SelectValue placeholder="Todas las sedes" /></SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Todas las sedes</SelectItem>
            {list.sedes.map((s) => <SelectItem key={s._id} value={s._id}>{s.nombre}</SelectItem>)}
          </SelectContent>
        </Select>
        <Select value={list.estado ?? "all"} onValueChange={(v) => list.setEstado(v === "all" ? undefined : v as EstadoOrden)}>
          <SelectTrigger className="w-36"><SelectValue placeholder="Estado" /></SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Todos</SelectItem>
            {ESTADOS_ORDEN.map((e) => <SelectItem key={e} value={e}>{e}</SelectItem>)}
          </SelectContent>
        </Select>
        {list.hasFilters && (
          <Button variant="ghost" size="sm" onClick={list.clearFilters} className="text-muted-foreground">
            <IconX className="size-4 mr-1" />Limpiar
          </Button>
        )}
      </div>
      <AdminOrdenesListTable
        ordenes={list.ordenes} isLoading={list.isLoading} error={list.error} refetch={list.refetch}
        currentPage={list.currentPage} totalPages={list.totalPages} pageSize={list.pageSize} total={list.total}
        onPageChange={list.onPageChange} onPageSizeChange={list.onPageSizeChange}
      />
    </div>
  );
}
