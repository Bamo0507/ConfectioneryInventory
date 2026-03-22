"use client";

import { useState } from "react";
import { IconSearch, IconX, IconPlus } from "@tabler/icons-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import type { Sede, CreateSedeInput } from "@/features/shared/types/sede.type";
import { useAdminSedesList } from "../hooks/useAdminSedesList";
import { AdminSedesListTable } from "./AdminSedesListTable";
import { SedeDialog } from "../../shared/components/SedeDialog";

export function AdminSedesListPage() {
  const list = useAdminSedesList();
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editing, setEditing] = useState<Sede | null>(null);

  function handleNew() { setEditing(null); setDialogOpen(true); }
  function handleEdit(s: Sede) { setEditing(s); setDialogOpen(true); }
  function handleSave(data: CreateSedeInput, id?: string) {
    if (id) list.updateItem({ id, input: data }, { onSuccess: () => setDialogOpen(false) });
    else list.createItem(data, { onSuccess: () => setDialogOpen(false) });
  }

  return (
    <div className="space-y-6 px-2 py-2 md:px-4 xl:px-8">
      <h1 className="text-2xl font-bold tracking-tight">Sedes</h1>
      <div className="flex flex-col sm:flex-row gap-3 items-start sm:items-center justify-between">
        <div className="flex gap-2">
          <div className="relative">
            <IconSearch className="absolute left-2.5 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
            <Input placeholder="Buscar sede..." value={list.search} onChange={(e) => list.setSearch(e.target.value)} className="pl-8 w-52" />
          </div>
          {list.hasFilters && (
            <Button variant="ghost" size="sm" onClick={list.clearFilters} className="text-muted-foreground">
              <IconX className="size-4 mr-1" />Limpiar
            </Button>
          )}
        </div>
        <Button onClick={handleNew} className="press-scale shrink-0"><IconPlus className="size-4 mr-1.5" />Nueva Sede</Button>
      </div>
      <AdminSedesListTable
        sedes={list.sedes} isLoading={list.isLoading} error={list.error} refetch={list.refetch}
        currentPage={list.currentPage} totalPages={list.totalPages} pageSize={list.pageSize} total={list.total}
        onPageChange={list.onPageChange} onPageSizeChange={list.onPageSizeChange}
        onEdit={handleEdit} onDelete={(id) => list.deleteItem(id)}
      />
      <SedeDialog open={dialogOpen} onOpenChange={setDialogOpen} editing={editing} onSave={handleSave} isPending={list.isCreating || list.isUpdating} />
    </div>
  );
}
