"use client";

import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { Skeleton } from "@/components/ui/skeleton";
import { InputField } from "@/components/shared/InputField";
import { TextareaField } from "@/components/shared/TextareaField";
import type { MetodoPago } from "@/features/shared/types/orden.type";
import { useAdminConfiguracion } from "../hooks/useAdminConfiguracion";

const schema = z.object({
  nombre_negocio: z.string().min(1),
  nit: z.string().min(1),
  direccion: z.string().min(1),
  telefono: z.string().min(1),
  texto_pie_recibo: z.string(),
});

type FormValues = z.infer<typeof schema>;

export function AdminConfiguracionPage() {
  const { config, isLoading, saveConfig, isSaving } = useAdminConfiguracion();

  const { control, handleSubmit, reset } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: { nombre_negocio: "", nit: "", direccion: "", telefono: "", texto_pie_recibo: "" },
  });

  useEffect(() => {
    if (config) reset({ nombre_negocio: config.nombre_negocio, nit: config.nit, direccion: config.direccion, telefono: config.telefono, texto_pie_recibo: config.texto_pie_recibo });
  }, [config, reset]);

  function onSubmit(values: FormValues) {
    saveConfig(values);
  }

  function toggleMetodo(metodo: MetodoPago) {
    if (!config) return;
    const activos = config.metodos_pago_activos.includes(metodo)
      ? config.metodos_pago_activos.filter((m) => m !== metodo)
      : [...config.metodos_pago_activos, metodo];
    saveConfig({ metodos_pago_activos: activos });
  }

  if (isLoading) return (
    <div className="space-y-6 px-2 py-2 md:px-4 xl:px-8">
      <Skeleton className="h-8 w-48 rounded-lg" />
      <Skeleton className="h-64 rounded-xl" />
      <Skeleton className="h-40 rounded-xl" />
    </div>
  );

  const METODOS: MetodoPago[] = ["Efectivo", "Tarjeta", "Transferencia"];

  return (
    <div className="space-y-6 px-2 py-2 md:px-4 xl:px-8 max-w-2xl">
      <h1 className="text-2xl font-bold tracking-tight">Configuración</h1>

      {/* Datos del negocio */}
      <Card className="bg-card rounded-xl border-0 shadow-sm">
        <CardHeader>
          <CardTitle className="text-base">Datos del negocio</CardTitle>
          <CardDescription>Información que aparece en los recibos</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <InputField control={control} name="nombre_negocio" label="Nombre del negocio" required />
            <div className="grid grid-cols-2 gap-4">
              <InputField control={control} name="nit" label="NIT" required />
              <InputField control={control} name="telefono" label="Teléfono" required />
            </div>
            <InputField control={control} name="direccion" label="Dirección" required />
            <TextareaField control={control} name="texto_pie_recibo" label="Texto de pie de recibo" rows={2} />
            <Button type="submit" disabled={isSaving} className="press-scale">
              {isSaving ? "Guardando..." : "Guardar cambios"}
            </Button>
          </form>
        </CardContent>
      </Card>

      {/* Métodos de pago */}
      <Card className="bg-card rounded-xl border-0 shadow-sm">
        <CardHeader>
          <CardTitle className="text-base">Métodos de pago</CardTitle>
          <CardDescription>Habilita los métodos disponibles en el POS</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {METODOS.map((metodo, i) => (
            <div key={metodo}>
              <div className="flex items-center justify-between py-1">
                <Label className="text-sm font-medium cursor-pointer">{metodo}</Label>
                <Switch
                  checked={config?.metodos_pago_activos.includes(metodo) ?? false}
                  onCheckedChange={() => toggleMetodo(metodo)}
                />
              </div>
              {i < METODOS.length - 1 && <Separator className="mt-3" />}
            </div>
          ))}
        </CardContent>
      </Card>

      {/* Receipt preview */}
      {config && (
        <Card className="bg-card rounded-xl border-0 shadow-sm">
          <CardHeader>
            <CardTitle className="text-base">Vista previa del encabezado de recibo</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="bg-muted/30 rounded-xl p-6 font-mono text-xs text-center space-y-1 max-w-xs mx-auto">
              <p className="font-bold text-sm">{config.nombre_negocio}</p>
              <p className="text-muted-foreground">NIT: {config.nit}</p>
              <p className="text-muted-foreground">{config.direccion}</p>
              <p className="text-muted-foreground">{config.telefono}</p>
              <Separator className="my-2" />
              <p className="text-muted-foreground">{config.texto_pie_recibo}</p>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
