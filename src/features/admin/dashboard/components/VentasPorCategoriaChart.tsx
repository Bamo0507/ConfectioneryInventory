"use client";

import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer, Legend } from "recharts";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { VentasPorCategoria } from "@/features/shared/types/dashboard.type";
import { formatCurrency } from "@/lib/utils";

const COLORS = ["#f4a7c3", "#b794f4", "#68d391", "#f6ad55", "#76e4f7", "#fc8181", "#a0aec0"];

interface VentasPorCategoriaChartProps {
  data: VentasPorCategoria[];
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function CustomTooltip({ active, payload }: any) {
  if (active && payload && payload.length) {
    return (
      <div className="rounded-xl border bg-popover p-3 shadow-md text-sm" style={{ borderColor: "oklch(0.88 0.02 355)" }}>
        <p className="font-medium">{payload[0].name}</p>
        <p className="text-muted-foreground">{formatCurrency(payload[0].value as number)}</p>
      </div>
    );
  }
  return null;
}

export function VentasPorCategoriaChart({ data }: VentasPorCategoriaChartProps) {
  return (
    <Card className="bg-card rounded-xl border-0 shadow-sm">
      <CardHeader className="pb-2">
        <CardTitle className="text-base font-semibold">Ventas por Categoría</CardTitle>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={260}>
          <PieChart>
            <Pie data={data} dataKey="total" nameKey="categoria" cx="50%" cy="45%" outerRadius={80} innerRadius={45}>
              {data.map((_, i) => (
                <Cell key={i} fill={COLORS[i % COLORS.length]} />
              ))}
            </Pie>
            <Tooltip content={<CustomTooltip />} />
            <Legend iconType="circle" iconSize={8} formatter={(v) => <span className="text-xs text-muted-foreground">{v}</span>} />
          </PieChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
}
