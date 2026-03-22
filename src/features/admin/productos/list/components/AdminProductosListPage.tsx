"use client";

import { useState } from "react";
import type { Producto, CreateProductoInput } from "@/features/shared/types/producto.type";
import { useAdminProductosList } from "../hooks/useAdminProductosList";
import { AdminProductosListHeader } from "./AdminProductosListHeader";
import { AdminProductosListTable } from "./AdminProductosListTable";
import { ProductoDialog } from "../../shared/components/ProductoDialog";

export function AdminProductosListPage() {
  const list = useAdminProductosList();
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editing, setEditing] = useState<Producto | null>(null);

  function handleNew() { setEditing(null); setDialogOpen(true); }
  function handleEdit(p: Producto) { setEditing(p); setDialogOpen(true); }

  function handleSave(data: CreateProductoInput, id?: string) {
    if (id) {
      list.updateItem({ id, input: data }, { onSuccess: () => setDialogOpen(false) });
    } else {
      list.createItem(data, { onSuccess: () => setDialogOpen(false) });
    }
  }

  return (
    <div className="space-y-6 px-2 py-2 md:px-4 xl:px-8">
      <h1 className="text-2xl font-bold tracking-tight">Productos</h1>
      <AdminProductosListHeader
        search={list.search}
        onSearchChange={list.setSearch}
        categoria={list.categoria}
        onCategoriaChange={list.setCategoria}
        hasFilters={list.hasFilters}
        onClearFilters={list.clearFilters}
        onNew={handleNew}
      />
      <AdminProductosListTable
        productos={list.productos}
        isLoading={list.isLoading}
        error={list.error}
        refetch={list.refetch}
        currentPage={list.currentPage}
        totalPages={list.totalPages}
        pageSize={list.pageSize}
        total={list.total}
        onPageChange={list.onPageChange}
        onPageSizeChange={list.onPageSizeChange}
        onEdit={handleEdit}
        onDelete={(id) => list.deleteItem(id)}
      />
      <ProductoDialog
        open={dialogOpen}
        onOpenChange={setDialogOpen}
        editing={editing}
        onSave={handleSave}
        isPending={list.isCreating || list.isUpdating}
      />
    </div>
  );
}
