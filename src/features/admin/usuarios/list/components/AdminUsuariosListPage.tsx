"use client";

import { useState } from "react";
import { IconSearch, IconX, IconPlus, IconPencil, IconTrash, IconUsers } from "@tabler/icons-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import type { Usuario, CreateUsuarioInput, UpdateUsuarioInput } from "@/features/shared/types/usuario.type";
import { PaginationControls } from "@/features/admin/shared/components/PaginationControls";
import { useAdminUsuariosList } from "../hooks/useAdminUsuariosList";
import { UsuarioDialog } from "../../shared/components/UsuarioDialog";

export function AdminUsuariosListPage() {
  const list = useAdminUsuariosList();
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editing, setEditing] = useState<Usuario | null>(null);

  function handleNew() { setEditing(null); setDialogOpen(true); }
  function handleEdit(u: Usuario) { setEditing(u); setDialogOpen(true); }
  function handleSave(data: CreateUsuarioInput | UpdateUsuarioInput, id?: string) {
    if (id) list.updateItem({ id, input: data as UpdateUsuarioInput }, { onSuccess: () => setDialogOpen(false) });
    else list.createItem(data as CreateUsuarioInput, { onSuccess: () => setDialogOpen(false) });
  }

  return (
    <div className="space-y-6 px-2 py-2 md:px-4 xl:px-8">
      <h1 className="text-2xl font-bold tracking-tight">Usuarios</h1>
      <div className="flex flex-col sm:flex-row gap-3 items-start sm:items-center justify-between">
        <div className="flex gap-2">
          <div className="relative">
            <IconSearch className="absolute left-2.5 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
            <Input placeholder="Buscar usuario..." value={list.search} onChange={(e) => list.setSearch(e.target.value)} className="pl-8 w-52" />
          </div>
          {list.hasFilters && <Button variant="ghost" size="sm" onClick={list.clearFilters} className="text-muted-foreground"><IconX className="size-4 mr-1" />Limpiar</Button>}
        </div>
        <Button onClick={handleNew} className="press-scale shrink-0"><IconPlus className="size-4 mr-1.5" />Nuevo Usuario</Button>
      </div>

      {list.isLoading ? (
        <div className="space-y-2">{Array.from({ length: 5 }).map((_, i) => <Skeleton key={i} className="h-12 w-full rounded-xl" />)}</div>
      ) : list.error ? (
        <div className="text-center py-12"><p className="text-destructive text-sm mb-3">Error al cargar usuarios</p><Button variant="outline" size="sm" onClick={() => void list.refetch()}>Reintentar</Button></div>
      ) : list.usuarios.length === 0 ? (
        <div className="flex flex-col items-center py-16 gap-2 text-muted-foreground"><IconUsers className="size-10 opacity-30" /><p className="text-sm">No se encontraron usuarios</p></div>
      ) : (
        <div className="space-y-3">
          <div className="rounded-xl border border-border overflow-hidden">
            <Table>
              <TableHeader>
                <TableRow className="bg-muted/40 hover:bg-muted/40">
                  <TableHead>Usuario</TableHead>
                  <TableHead>Nombre de usuario</TableHead>
                  <TableHead>Rol</TableHead>
                  <TableHead>Sede</TableHead>
                  <TableHead>Estado</TableHead>
                  <TableHead className="w-20" />
                </TableRow>
              </TableHeader>
              <TableBody>
                {list.usuarios.map((u) => (
                  <TableRow key={u._id} className="hover:bg-muted/30">
                    <TableCell>
                      <div className="flex items-center gap-3">
                        <div className="flex size-8 shrink-0 items-center justify-center rounded-full bg-primary/15 text-xs font-semibold text-primary uppercase">
                          {u.nombre_completo.charAt(0)}
                        </div>
                        <span className="text-sm font-medium">{u.nombre_completo}</span>
                      </div>
                    </TableCell>
                    <TableCell className="text-sm text-muted-foreground">{u.nombre_usuario}</TableCell>
                    <TableCell>
                      <Badge className={u.tipo_usuario === "admin" ? "bg-primary/15 text-primary hover:bg-primary/15" : "bg-secondary/30 text-secondary-foreground hover:bg-secondary/30"}>
                        {u.tipo_usuario === "admin" ? "Administrador" : "POS"}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-sm text-muted-foreground">{u.sede?.nombre ?? "—"}</TableCell>
                    <TableCell>
                      <Badge className={u.activo ? "bg-green-100 text-green-800 hover:bg-green-100" : "bg-muted text-muted-foreground hover:bg-muted"}>
                        {u.activo ? "Activo" : "Inactivo"}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <div className="flex gap-1">
                        <Button variant="ghost" size="icon" className="size-8" onClick={() => handleEdit(u)}><IconPencil className="size-4" /></Button>
                        <Button variant="ghost" size="icon" className="size-8 text-destructive hover:text-destructive" onClick={() => list.deleteItem(u._id)}><IconTrash className="size-4" /></Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
          <PaginationControls currentPage={list.currentPage} totalPages={list.totalPages} pageSize={list.pageSize} total={list.total} onPageChange={list.onPageChange} onPageSizeChange={list.onPageSizeChange} />
        </div>
      )}

      <UsuarioDialog open={dialogOpen} onOpenChange={setDialogOpen} editing={editing} onSave={handleSave} isPending={list.isCreating || list.isUpdating} />
    </div>
  );
}
