"use client";

import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { InputField } from "@/components/shared/InputField";
import { SwitchField } from "@/components/shared/SwitchField";
import type { Sede, CreateSedeInput } from "@/features/shared/types/sede.type";

const schema = z.object({
  nombre: z.string().min(1, "Nombre requerido"),
  direccion: z.string().min(1, "Dirección requerida"),
  telefono: z.string().min(1, "Teléfono requerido"),
  encargado: z.string().min(1, "Encargado requerido"),
  horario: z.string().min(1, "Horario requerido"),
  activa: z.boolean().default(true),
});

type FormValues = z.infer<typeof schema>;

interface SedeDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  editing: Sede | null;
  onSave: (data: CreateSedeInput, id?: string) => void;
  isPending: boolean;
}

export function SedeDialog({ open, onOpenChange, editing, onSave, isPending }: SedeDialogProps) {
  const { control, handleSubmit, reset } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: { nombre: "", direccion: "", telefono: "", encargado: "", horario: "", activa: true },
  });

  useEffect(() => {
    if (open) reset(editing ?? { nombre: "", direccion: "", telefono: "", encargado: "", horario: "", activa: true });
  }, [open, editing, reset]);

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-md rounded-2xl">
        <DialogHeader><DialogTitle>{editing ? "Editar Sede" : "Nueva Sede"}</DialogTitle></DialogHeader>
        <form onSubmit={handleSubmit((v) => onSave(v, editing?._id))} className="space-y-4 py-2">
          <InputField control={control} name="nombre" label="Nombre" required />
          <InputField control={control} name="direccion" label="Dirección" required />
          <div className="grid grid-cols-2 gap-4">
            <InputField control={control} name="telefono" label="Teléfono" required />
            <InputField control={control} name="encargado" label="Encargado" required />
          </div>
          <InputField control={control} name="horario" label="Horario" required />
          <SwitchField control={control} name="activa" label="Sede activa" />
          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>Cancelar</Button>
            <Button type="submit" disabled={isPending}>{isPending ? "Guardando..." : "Guardar"}</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
