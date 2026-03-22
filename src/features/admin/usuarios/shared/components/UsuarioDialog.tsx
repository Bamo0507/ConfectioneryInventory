"use client";

import { useEffect } from "react";
import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useQuery } from "@tanstack/react-query";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { InputField } from "@/components/shared/InputField";
import { SelectField } from "@/components/shared/SelectField";
import { SwitchField } from "@/components/shared/SwitchField";
import { getAllSedes } from "@/features/admin/admin-sedes-api";
import type { Usuario, CreateUsuarioInput, UpdateUsuarioInput } from "@/features/shared/types/usuario.type";

const createSchema = z.object({
  nombre_completo: z.string().min(1, "Nombre requerido"),
  nombre_usuario: z.string().min(1, "Usuario requerido"),
  password: z.string().min(6, "Mínimo 6 caracteres"),
  tipo_usuario: z.enum(["admin", "pos"]),
  sede_asignada: z.string().optional(),
  activo: z.boolean().default(true),
});

const editSchema = createSchema.extend({ password: z.string().optional() });

type CreateFormValues = z.infer<typeof createSchema>;
type EditFormValues = z.infer<typeof editSchema>;
type FormValues = CreateFormValues | EditFormValues;

interface UsuarioDialogProps {
  open: boolean;
  onOpenChange: (v: boolean) => void;
  editing: Usuario | null;
  onSave: (data: CreateUsuarioInput | UpdateUsuarioInput, id?: string) => void;
  isPending: boolean;
}

const TIPO_OPTIONS = [
  { label: "Administrador", value: "admin" },
  { label: "Punto de Venta", value: "pos" },
];

export function UsuarioDialog({ open, onOpenChange, editing, onSave, isPending }: UsuarioDialogProps) {
  const { control, handleSubmit, reset } = useForm<FormValues>({
    resolver: zodResolver(editing ? editSchema : createSchema) as never,
    defaultValues: { nombre_completo: "", nombre_usuario: "", password: "", tipo_usuario: "pos", sede_asignada: "", activo: true },
  });

  const tipo = useWatch({ control, name: "tipo_usuario" });

  const { data: sedes = [] } = useQuery({ queryKey: ["admin", "sedes", "all"], queryFn: getAllSedes, staleTime: 10 * 60 * 1000 });
  const sedeOptions = sedes.map((s) => ({ label: s.nombre, value: s._id }));

  useEffect(() => {
    if (open) {
      reset(editing
        ? { nombre_completo: editing.nombre_completo, nombre_usuario: editing.nombre_usuario, password: "", tipo_usuario: editing.tipo_usuario, sede_asignada: editing.sede_asignada ?? "", activo: editing.activo }
        : { nombre_completo: "", nombre_usuario: "", password: "", tipo_usuario: "pos", sede_asignada: "", activo: true }
      );
    }
  }, [open, editing, reset]);

  function onSubmit(values: FormValues) {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const data: any = { ...values };
    if (!data.password) delete data.password;
    if (data.tipo_usuario !== "pos") delete data.sede_asignada;
    onSave(data, editing?._id);
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-md rounded-2xl">
        <DialogHeader><DialogTitle>{editing ? "Editar Usuario" : "Nuevo Usuario"}</DialogTitle></DialogHeader>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 py-2">
          <InputField control={control} name="nombre_completo" label="Nombre completo" required />
          <div className="grid grid-cols-2 gap-4">
            <InputField control={control} name="nombre_usuario" label="Usuario" required />
            <InputField control={control} name="password" label={editing ? "Nueva contraseña" : "Contraseña"} type="password" required={!editing} />
          </div>
          <SelectField control={control} name="tipo_usuario" label="Rol" options={TIPO_OPTIONS} required />
          {tipo === "pos" && (
            <SelectField control={control} name="sede_asignada" label="Sede asignada" options={sedeOptions} required />
          )}
          <SwitchField control={control} name="activo" label="Usuario activo" />
          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>Cancelar</Button>
            <Button type="submit" disabled={isPending}>{isPending ? "Guardando..." : "Guardar"}</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
