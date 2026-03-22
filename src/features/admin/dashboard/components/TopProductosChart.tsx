"use client";

import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from "recharts";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { ProductoMasVendido } from "@/features/shared/types/dashboard.type";
import { formatCurrency } from "@/lib/utils";

interface TopProductosChartProps {
  data: ProductoMasVendido[];
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function CustomTooltip({ active, payload, label }: any) {
  if (active && payload && payload.length) {
    return (
      <div className="rounded-xl border bg-popover p-3 shadow-md text-sm" style={{ borderColor: "oklch(0.88 0.02 355)" }}>
        <p className="font-medium">{label}</p>
        <p className="text-muted-foreground">Ingresos: {formatCurrency(payload[0].value as number)}</p>
      </div>
    );
  }
  return null;
}

export function TopProductosChart({ data }: TopProductosChartProps) {
  const sliced = data.slice(0, 5).map((d) => ({
    ...d,
    nombre_corto: d.nombre.length > 14 ? d.nombre.slice(0, 14) + "…" : d.nombre,
  }));

  return (
    <Card className="bg-card rounded-xl border-0 shadow-sm">
      <CardHeader className="pb-2">
        <CardTitle className="text-base font-semibold">Top 5 Productos</CardTitle>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={260}>
          <BarChart data={sliced} layout="vertical" margin={{ top: 5, right: 20, left: 10, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="oklch(0.88 0.02 355)" horizontal={false} />
            <XAxis type="number" tick={{ fontSize: 11 }} axisLine={false} tickLine={false} tickFormatter={(v: number) => `Q${(v / 1000).toFixed(0)}k`} />
            <YAxis type="category" dataKey="nombre_corto" tick={{ fontSize: 11 }} axisLine={false} tickLine={false} width={90} />
            <Tooltip content={<CustomTooltip />} />
            <Bar dataKey="revenue" fill="#b794f4" radius={[0, 6, 6, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
}
