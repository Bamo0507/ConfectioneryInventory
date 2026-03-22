"use client";

import { IconAlertTriangle, IconPackage } from "@tabler/icons-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { AlertaStock } from "@/features/shared/types/dashboard.type";

interface AlertasStockListProps {
  alertas: AlertaStock[];
}

export function AlertasStockList({ alertas }: AlertasStockListProps) {
  return (
    <Card className="bg-card rounded-xl border-0 shadow-sm">
      <CardHeader className="pb-3">
        <div className="flex items-center gap-2">
          <IconAlertTriangle className="size-4 text-amber-500" />
          <CardTitle className="text-base font-semibold">Alertas de Inventario</CardTitle>
          {alertas.length > 0 && (
            <Badge className="ml-auto bg-amber-100 text-amber-800 hover:bg-amber-100 text-xs">
              {alertas.length} alertas
            </Badge>
          )}
        </div>
      </CardHeader>
      <CardContent>
        {alertas.length === 0 ? (
          <div className="flex flex-col items-center py-8 text-muted-foreground gap-2">
            <IconPackage className="size-8 opacity-40" />
            <p className="text-sm">Todo el inventario está en niveles normales</p>
          </div>
        ) : (
          <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
            {alertas.map((alerta, i) => (
              <div key={i} className="flex items-center justify-between rounded-xl bg-muted/50 px-4 py-3 gap-3">
                <div className="min-w-0">
                  <p className="text-sm font-medium truncate">{alerta.nombre_producto}</p>
                  <p className="text-xs text-muted-foreground truncate">{alerta.nombre_sede}</p>
                </div>
                <Badge
                  className={
                    alerta.cantidad === 0
                      ? "bg-red-100 text-red-800 hover:bg-red-100 shrink-0"
                      : "bg-amber-100 text-amber-800 hover:bg-amber-100 shrink-0"
                  }
                >
                  {alerta.cantidad === 0 ? "Agotado" : `${alerta.cantidad} uds`}
                </Badge>
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
