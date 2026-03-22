"use client";

import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useQuery } from "@tanstack/react-query";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { InputField } from "@/components/shared/InputField";
import { SelectField } from "@/components/shared/SelectField";
import { TextareaField } from "@/components/shared/TextareaField";
import { getAllSedes } from "@/features/admin/admin-sedes-api";
import { getProductos } from "@/features/admin/admin-productos-api";
import { TIPOS_MOVIMIENTO_MANUAL, TIPO_MOVIMIENTO_LABELS, type TipoMovimiento } from "@/features/shared/types/inventario.type";

const schema = z.object({
  producto_id: z.string().min(1, "Selecciona un producto"),
  sede_id: z.string().min(1, "Selecciona una sede"),
  tipo: z.enum(["Compra", "Merma", "Ajuste"]),
  cantidad: z.coerce.number().int().positive("Debe ser mayor a 0"),
  motivo: z.string().min(1, "Motivo requerido"),
});

type FormValues = z.infer<typeof schema>;

interface AjusteInventarioDialogProps {
  open: boolean;
  onOpenChange: (v: boolean) => void;
  onSave: (data: { producto_id: string; sede_id: string; tipo: TipoMovimiento; cantidad: number; motivo: string }) => void;
  isPending: boolean;
}

export function AjusteInventarioDialog({ open, onOpenChange, onSave, isPending }: AjusteInventarioDialogProps) {
  const { control, handleSubmit, reset } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: { producto_id: "", sede_id: "", tipo: "Compra", cantidad: 1, motivo: "" },
  });

  useEffect(() => { if (open) reset({ producto_id: "", sede_id: "", tipo: "Compra", cantidad: 1, motivo: "" }); }, [open, reset]);

  const { data: sedesData } = useQuery({ queryKey: ["admin", "sedes", "all"], queryFn: getAllSedes, staleTime: 10 * 60 * 1000 });
  const { data: prodData } = useQuery({ queryKey: ["admin", "productos", "list", {}], queryFn: () => getProductos({ pageSize: 100 }), staleTime: 5 * 60 * 1000 });

  const sedeOptions = (sedesData ?? []).map((s) => ({ label: s.nombre, value: s._id }));
  const prodOptions = (prodData?.data ?? []).map((p) => ({ label: p.nombre, value: p._id }));
  const tipoOptions = TIPOS_MOVIMIENTO_MANUAL.map((t) => ({ label: TIPO_MOVIMIENTO_LABELS[t], value: t }));

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-md rounded-2xl">
        <DialogHeader><DialogTitle>Ajustar Inventario</DialogTitle></DialogHeader>
        <form onSubmit={handleSubmit((v) => onSave({ ...v, tipo: v.tipo as TipoMovimiento }))} className="space-y-4 py-2">
          <SelectField control={control} name="producto_id" label="Producto" options={prodOptions} required />
          <SelectField control={control} name="sede_id" label="Sede" options={sedeOptions} required />
          <div className="grid grid-cols-2 gap-4">
            <SelectField control={control} name="tipo" label="Tipo" options={tipoOptions} required />
            <InputField control={control} name="cantidad" label="Cantidad" type="number" required />
          </div>
          <TextareaField control={control} name="motivo" label="Motivo" required rows={2} />
          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>Cancelar</Button>
            <Button type="submit" disabled={isPending}>{isPending ? "Guardando..." : "Ajustar"}</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
