"use client";

import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from "recharts";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { VentasPorSede } from "@/features/shared/types/dashboard.type";
import { formatCurrency } from "@/lib/utils";

interface VentasPorSedeChartProps {
  data: VentasPorSede[];
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function CustomTooltip({ active, payload, label }: any) {
  if (active && payload && payload.length) {
    return (
      <div
        className="rounded-xl border bg-popover p-3 shadow-md text-sm"
        style={{ borderColor: "oklch(0.88 0.02 355)" }}
      >
        <p className="font-medium text-foreground">{label}</p>
        <p className="text-muted-foreground">
          Ventas: {formatCurrency(payload[0].value as number)}
        </p>
        {payload[1] && (
          <p className="text-muted-foreground">
            Órdenes: {payload[1].value}
          </p>
        )}
      </div>
    );
  }
  return null;
}

export function VentasPorSedeChart({ data }: VentasPorSedeChartProps) {
  return (
    <Card className="bg-card rounded-xl border-0 shadow-sm">
      <CardHeader className="pb-2">
        <CardTitle className="text-base font-semibold">Ventas por Sede</CardTitle>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={260}>
          <BarChart
            data={data}
            margin={{ top: 5, right: 10, left: 10, bottom: 5 }}
          >
            <CartesianGrid
              strokeDasharray="3 3"
              stroke="oklch(0.88 0.02 355)"
              vertical={false}
            />
            <XAxis
              dataKey="nombre_sede"
              tick={{ fontSize: 12 }}
              axisLine={false}
              tickLine={false}
            />
            <YAxis
              tick={{ fontSize: 11 }}
              axisLine={false}
              tickLine={false}
              tickFormatter={(v: number) => `Q${(v / 1000).toFixed(0)}k`}
            />
            <Tooltip content={<CustomTooltip />} />
            <Bar dataKey="total" fill="#f4a7c3" radius={[6, 6, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
}
