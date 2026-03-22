"use client";

import Link from "next/link";
import { IconChevronLeft, IconPrinter } from "@tabler/icons-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Skeleton } from "@/components/ui/skeleton";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { formatCurrency, formatDateTime } from "@/lib/utils";
import { ESTADO_ORDEN_CLASSES, METODO_PAGO_LABELS } from "@/features/shared/types/orden.type";
import { useAdminOrdenDetail } from "../hooks/useAdminOrdenDetail";

interface AdminOrdenDetailPageProps { id: string; }

export function AdminOrdenDetailPage({ id }: AdminOrdenDetailPageProps) {
  const { orden, isLoading, error, cancelar, isCancelling } = useAdminOrdenDetail(id);

  if (isLoading) return (
    <div className="space-y-6 px-2 py-2 md:px-4 xl:px-8">
      <Skeleton className="h-8 w-40 rounded-lg" />
      <Skeleton className="h-64 w-full rounded-xl" />
    </div>
  );

  if (error || !orden) return (
    <div className="text-center py-24">
      <p className="text-destructive text-sm mb-3">No se encontró la orden</p>
      <Button variant="outline" asChild><Link href="/admin/ordenes">Volver</Link></Button>
    </div>
  );

  const cls = ESTADO_ORDEN_CLASSES[orden.estado];

  return (
    <div className="space-y-6 px-2 py-2 md:px-4 xl:px-8">
      <div className="flex items-center gap-3">
        <Button variant="ghost" size="icon" asChild className="size-8">
          <Link href="/admin/ordenes"><IconChevronLeft className="size-5" /></Link>
        </Button>
        <h1 className="text-2xl font-bold tracking-tight">Orden #{orden.numero_orden}</h1>
        <Badge className={`${cls.bg} ${cls.text} hover:${cls.bg}`}>{orden.estado}</Badge>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="bg-card rounded-xl border-0 shadow-sm">
          <CardHeader className="pb-2"><CardTitle className="text-sm font-medium text-muted-foreground">Información</CardTitle></CardHeader>
          <CardContent className="space-y-2 text-sm">
            <div className="flex justify-between"><span className="text-muted-foreground">Fecha</span><span>{formatDateTime(orden.created_at)}</span></div>
            <div className="flex justify-between"><span className="text-muted-foreground">Sede</span><span>{orden.nombre_sede}</span></div>
            <div className="flex justify-between"><span className="text-muted-foreground">Atendido por</span><span>{orden.nombre_usuario}</span></div>
            <div className="flex justify-between"><span className="text-muted-foreground">Método de pago</span><span>{METODO_PAGO_LABELS[orden.metodo_pago]}</span></div>
          </CardContent>
        </Card>

        <Card className="md:col-span-2 bg-card rounded-xl border-0 shadow-sm">
          <CardHeader className="pb-2"><CardTitle className="text-sm font-medium text-muted-foreground">Productos</CardTitle></CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow className="bg-muted/30 hover:bg-muted/30">
                  <TableHead>Producto</TableHead>
                  <TableHead className="tabular-nums text-right">Precio unit.</TableHead>
                  <TableHead className="tabular-nums text-right">Cant.</TableHead>
                  <TableHead className="tabular-nums text-right">Subtotal</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {orden.productos.map((p, i) => (
                  <TableRow key={i} className="hover:bg-muted/20">
                    <TableCell className="text-sm font-medium">{p.nombre}</TableCell>
                    <TableCell className="tabular-nums text-right text-sm text-muted-foreground">{formatCurrency(p.precio_unitario)}</TableCell>
                    <TableCell className="tabular-nums text-right text-sm">{p.cantidad}</TableCell>
                    <TableCell className="tabular-nums text-right text-sm font-medium">{formatCurrency(p.subtotal)}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
            <Separator className="my-3" />
            <div className="flex justify-between text-lg font-bold px-4">
              <span>Total</span>
              <span className="tabular-nums">{formatCurrency(orden.total)}</span>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="flex gap-3">
        <Button variant="outline" onClick={() => window.print()} className="press-scale">
          <IconPrinter className="size-4 mr-1.5" />Imprimir
        </Button>
        {orden.estado !== "Cancelada" && (
          <Button variant="destructive" onClick={() => cancelar()} disabled={isCancelling} className="press-scale">
            {isCancelling ? "Cancelando..." : "Cancelar Orden"}
          </Button>
        )}
      </div>
    </div>
  );
}
