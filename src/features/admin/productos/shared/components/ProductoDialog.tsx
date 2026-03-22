"use client";

import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { InputField } from "@/components/shared/InputField";
import { SelectField } from "@/components/shared/SelectField";
import { SwitchField } from "@/components/shared/SwitchField";
import { TextareaField } from "@/components/shared/TextareaField";
import { CATEGORIAS_PRODUCTO, type Producto, type CreateProductoInput } from "@/features/shared/types/producto.type";
import type { Option } from "@/lib/types/Option";

const schema = z.object({
  nombre: z.string().min(1, "Nombre requerido"),
  nombre_japones: z.string().optional(),
  descripcion: z.string().min(1, "Descripción requerida"),
  categoria: z.enum(["Mochi", "Dorayaki", "Cheesecake", "Bebidas", "Taiyaki", "Daifuku", "Otros"]),
  precio_unitario: z.coerce.number().positive("Debe ser mayor a 0"),
  costo: z.coerce.number().positive("Debe ser mayor a 0"),
  imagen_url: z.string().optional().default(""),
  activo: z.boolean().default(true),
  stock_minimo: z.coerce.number().int().min(0),
});

type FormValues = z.infer<typeof schema>;

const CATEGORIA_OPTIONS: Option[] = CATEGORIAS_PRODUCTO.map((c) => ({ label: c, value: c }));

interface ProductoDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  editing: Producto | null;
  onSave: (data: CreateProductoInput, id?: string) => void;
  isPending: boolean;
}

export function ProductoDialog({ open, onOpenChange, editing, onSave, isPending }: ProductoDialogProps) {
  const { control, handleSubmit, reset } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      nombre: "", nombre_japones: "", descripcion: "", categoria: "Mochi",
      precio_unitario: 0, costo: 0, imagen_url: "", activo: true, stock_minimo: 10,
    },
  });

  useEffect(() => {
    if (open) {
      reset(
        editing
          ? { ...editing, nombre_japones: editing.nombre_japones ?? "" }
          : { nombre: "", nombre_japones: "", descripcion: "", categoria: "Mochi", precio_unitario: 0, costo: 0, imagen_url: "", activo: true, stock_minimo: 10 }
      );
    }
  }, [open, editing, reset]);

  const onSubmit = (values: FormValues) => {
    const input: CreateProductoInput = {
      ...values,
      nombre_japones: values.nombre_japones || undefined,
      imagen_url: values.imagen_url || "",
    };
    onSave(input, editing?._id);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-lg rounded-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>{editing ? "Editar Producto" : "Nuevo Producto"}</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 py-2">
          <div className="grid grid-cols-2 gap-4">
            <InputField control={control} name="nombre" label="Nombre" required className="col-span-2" />
            <InputField control={control} name="nombre_japones" label="Nombre en japonés" />
            <SelectField control={control} name="categoria" label="Categoría" options={CATEGORIA_OPTIONS} required />
          </div>
          <TextareaField control={control} name="descripcion" label="Descripción" required rows={2} />
          <div className="grid grid-cols-3 gap-4">
            <InputField control={control} name="precio_unitario" label="Precio (GTQ)" type="number" required />
            <InputField control={control} name="costo" label="Costo (GTQ)" type="number" required />
            <InputField control={control} name="stock_minimo" label="Stock mín." type="number" required />
          </div>
          <InputField control={control} name="imagen_url" label="URL de imagen" />
          <SwitchField control={control} name="activo" label="Activo" description="El producto aparece en el POS" />
          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>Cancelar</Button>
            <Button type="submit" disabled={isPending}>{isPending ? "Guardando..." : "Guardar"}</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
