"use client";

import { IconPencil, IconTrash, IconBuildingStore } from "@tabler/icons-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import type { Sede } from "@/features/shared/types/sede.type";
import { PaginationControls } from "@/features/admin/shared/components/PaginationControls";

interface Props {
  sedes: Sede[];
  isLoading: boolean;
  error: Error | null;
  refetch: () => void;
  currentPage: number; totalPages: number; pageSize: number; total: number;
  onPageChange: (p: number) => void; onPageSizeChange: (s: number) => void;
  onEdit: (s: Sede) => void; onDelete: (id: string) => void;
}

export function AdminSedesListTable({ sedes, isLoading, error, refetch, currentPage, totalPages, pageSize, total, onPageChange, onPageSizeChange, onEdit, onDelete }: Props) {
  if (isLoading) return <div className="space-y-2">{Array.from({ length: 4 }).map((_, i) => <Skeleton key={i} className="h-14 w-full rounded-xl" />)}</div>;
  if (error) return <div className="text-center py-12"><p className="text-destructive text-sm mb-3">Error al cargar sedes</p><Button variant="outline" size="sm" onClick={refetch}>Reintentar</Button></div>;
  if (sedes.length === 0) return (
    <div className="flex flex-col items-center py-16 gap-2 text-muted-foreground">
      <IconBuildingStore className="size-10 opacity-30" />
      <p className="text-sm">No se encontraron sedes</p>
    </div>
  );

  return (
    <div className="space-y-3">
      <div className="rounded-xl border border-border overflow-hidden">
        <Table>
          <TableHeader>
            <TableRow className="bg-muted/40 hover:bg-muted/40">
              <TableHead>Sede</TableHead>
              <TableHead>Encargado</TableHead>
              <TableHead>Teléfono</TableHead>
              <TableHead>Horario</TableHead>
              <TableHead>Estado</TableHead>
              <TableHead className="w-20" />
            </TableRow>
          </TableHeader>
          <TableBody>
            {sedes.map((s) => (
              <TableRow key={s._id} className="hover:bg-muted/30">
                <TableCell>
                  <p className="font-medium text-sm">{s.nombre}</p>
                  <p className="text-xs text-muted-foreground">{s.direccion}</p>
                </TableCell>
                <TableCell className="text-sm">{s.encargado}</TableCell>
                <TableCell className="text-sm text-muted-foreground">{s.telefono}</TableCell>
                <TableCell className="text-xs text-muted-foreground max-w-[180px] truncate">{s.horario}</TableCell>
                <TableCell>
                  <Badge className={s.activa ? "bg-green-100 text-green-800 hover:bg-green-100" : "bg-muted text-muted-foreground hover:bg-muted"}>
                    {s.activa ? "Activa" : "Inactiva"}
                  </Badge>
                </TableCell>
                <TableCell>
                  <div className="flex gap-1">
                    <Button variant="ghost" size="icon" className="size-8" onClick={() => onEdit(s)}><IconPencil className="size-4" /></Button>
                    <Button variant="ghost" size="icon" className="size-8 text-destructive hover:text-destructive" onClick={() => onDelete(s._id)}><IconTrash className="size-4" /></Button>
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
      <PaginationControls currentPage={currentPage} totalPages={totalPages} pageSize={pageSize} total={total} onPageChange={onPageChange} onPageSizeChange={onPageSizeChange} />
    </div>
  );
}
