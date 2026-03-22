"use client";

import { BarChart, Bar, LineChart, Line, XAxis, YAxis, Tooltip, CartesianGrid, ResponsiveContainer } from "recharts";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { formatCurrency } from "@/lib/utils";
import { useAdminReportes } from "../hooks/useAdminReportes";

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function ChartTooltip({ active, payload, label }: any) {
  if (active && payload?.length) return (
    <div className="rounded-xl border bg-popover p-3 shadow-md text-sm" style={{ borderColor: "oklch(0.88 0.02 355)" }}>
      <p className="font-medium">{label}</p>
      {payload.map((p: { name: string; value: number }, i: number) => (
        <p key={i} className="text-muted-foreground">{p.name}: {typeof p.value === "number" && p.value > 100 ? formatCurrency(p.value) : p.value}</p>
      ))}
    </div>
  );
  return null;
}

export function AdminReportesPage() {
  const r = useAdminReportes();

  return (
    <div className="space-y-6 px-2 py-2 md:px-4 xl:px-8">
      <h1 className="text-2xl font-bold tracking-tight">Reportes</h1>

      <Tabs value={r.activeTab} onValueChange={r.setActiveTab}>
        <TabsList>
          <TabsTrigger value="ventas">Ventas</TabsTrigger>
          <TabsTrigger value="productos">Productos</TabsTrigger>
          <TabsTrigger value="rentabilidad">Rentabilidad</TabsTrigger>
          <TabsTrigger value="sede">Por Sede</TabsTrigger>
        </TabsList>

        {/* VENTAS */}
        <TabsContent value="ventas" className="mt-4 space-y-4">
          {r.loadingVentas ? <Skeleton className="h-72 rounded-xl" /> : (
            <Card className="bg-card rounded-xl border-0 shadow-sm">
              <CardHeader><CardTitle className="text-base">Ventas diarias (últimos 30 días)</CardTitle></CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={280}>
                  <LineChart data={r.ventasDiarias} margin={{ top: 5, right: 10, left: 10, bottom: 5 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="oklch(0.88 0.02 355)" vertical={false} />
                    <XAxis dataKey="fecha" tick={{ fontSize: 10 }} axisLine={false} tickLine={false} />
                    <YAxis tick={{ fontSize: 11 }} axisLine={false} tickLine={false} tickFormatter={(v: number) => `Q${(v/1000).toFixed(0)}k`} />
                    <Tooltip content={<ChartTooltip />} />
                    <Line type="monotone" dataKey="total" name="Ventas" stroke="#f4a7c3" strokeWidth={2} dot={false} />
                  </LineChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          )}
        </TabsContent>

        {/* PRODUCTOS */}
        <TabsContent value="productos" className="mt-4 space-y-4">
          {r.loadingProductos ? <Skeleton className="h-64 rounded-xl" /> : (
            <>
              <Card className="bg-card rounded-xl border-0 shadow-sm">
                <CardHeader><CardTitle className="text-base">Top productos por ingresos</CardTitle></CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={260}>
                    <BarChart data={r.topProductos.slice(0, 10)} layout="vertical" margin={{ top: 5, right: 20, left: 10, bottom: 5 }}>
                      <CartesianGrid strokeDasharray="3 3" stroke="oklch(0.88 0.02 355)" horizontal={false} />
                      <XAxis type="number" tick={{ fontSize: 11 }} axisLine={false} tickLine={false} tickFormatter={(v: number) => `Q${(v/1000).toFixed(0)}k`} />
                      <YAxis type="category" dataKey="nombre" tick={{ fontSize: 11 }} axisLine={false} tickLine={false} width={100}
                        tickFormatter={(v: string) => v.length > 12 ? v.slice(0, 12) + "…" : v} />
                      <Tooltip content={<ChartTooltip />} />
                      <Bar dataKey="revenue" name="Ingresos" fill="#b794f4" radius={[0, 6, 6, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>
              <div className="rounded-xl border border-border overflow-hidden">
                <Table>
                  <TableHeader><TableRow className="bg-muted/40 hover:bg-muted/40"><TableHead>Producto</TableHead><TableHead className="tabular-nums">Uds. vendidas</TableHead><TableHead className="tabular-nums">Ingresos</TableHead></TableRow></TableHeader>
                  <TableBody>
                    {r.topProductos.map((p) => (
                      <TableRow key={p.producto_id} className="hover:bg-muted/30">
                        <TableCell className="font-medium text-sm">{p.nombre}</TableCell>
                        <TableCell className="tabular-nums text-sm">{p.cantidad_vendida}</TableCell>
                        <TableCell className="tabular-nums font-medium text-sm">{formatCurrency(p.revenue)}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </>
          )}
        </TabsContent>

        {/* RENTABILIDAD */}
        <TabsContent value="rentabilidad" className="mt-4">
          {r.loadingRentabilidad ? <Skeleton className="h-64 rounded-xl" /> : (
            <div className="rounded-xl border border-border overflow-hidden">
              <Table>
                <TableHeader><TableRow className="bg-muted/40 hover:bg-muted/40">
                  <TableHead>Producto</TableHead>
                  <TableHead className="tabular-nums">Precio</TableHead>
                  <TableHead className="tabular-nums">Costo</TableHead>
                  <TableHead className="tabular-nums">Margen</TableHead>
                  <TableHead className="tabular-nums">Uds.</TableHead>
                  <TableHead className="tabular-nums">Ganancia total</TableHead>
                </TableRow></TableHeader>
                <TableBody>
                  {r.rentabilidad.map((p) => (
                    <TableRow key={p.producto_id} className="hover:bg-muted/30">
                      <TableCell className="font-medium text-sm">{p.nombre}</TableCell>
                      <TableCell className="tabular-nums text-sm">{formatCurrency(p.precio)}</TableCell>
                      <TableCell className="tabular-nums text-sm text-muted-foreground">{formatCurrency(p.costo)}</TableCell>
                      <TableCell>
                        <Badge className={p.margen_pct >= 40 ? "bg-green-100 text-green-800 hover:bg-green-100" : p.margen_pct >= 25 ? "bg-amber-100 text-amber-800 hover:bg-amber-100" : "bg-red-100 text-red-800 hover:bg-red-100"}>
                          {p.margen_pct}%
                        </Badge>
                      </TableCell>
                      <TableCell className="tabular-nums text-sm">{p.unidades_vendidas}</TableCell>
                      <TableCell className="tabular-nums font-medium text-sm text-green-700">{formatCurrency(p.ganancia_total)}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          )}
        </TabsContent>

        {/* POR SEDE */}
        <TabsContent value="sede" className="mt-4 space-y-4">
          {r.loadingSede ? <Skeleton className="h-64 rounded-xl" /> : (
            <>
              <Card className="bg-card rounded-xl border-0 shadow-sm">
                <CardHeader><CardTitle className="text-base">Ventas por sede</CardTitle></CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={240}>
                    <BarChart data={r.ventasPorSede} margin={{ top: 5, right: 10, left: 10, bottom: 5 }}>
                      <CartesianGrid strokeDasharray="3 3" stroke="oklch(0.88 0.02 355)" vertical={false} />
                      <XAxis dataKey="nombre_sede" tick={{ fontSize: 11 }} axisLine={false} tickLine={false}
                        tickFormatter={(v: string) => v.replace("Sakura — ", "")} />
                      <YAxis tick={{ fontSize: 11 }} axisLine={false} tickLine={false} tickFormatter={(v: number) => `Q${(v/1000).toFixed(0)}k`} />
                      <Tooltip content={<ChartTooltip />} />
                      <Bar dataKey="total" name="Ventas" fill="#68d391" radius={[6, 6, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>
              <div className="rounded-xl border border-border overflow-hidden">
                <Table>
                  <TableHeader><TableRow className="bg-muted/40 hover:bg-muted/40"><TableHead>Sede</TableHead><TableHead className="tabular-nums">Ordenes</TableHead><TableHead className="tabular-nums">Ventas totales</TableHead></TableRow></TableHeader>
                  <TableBody>
                    {r.ventasPorSede.map((s) => (
                      <TableRow key={s.sede_id} className="hover:bg-muted/30">
                        <TableCell className="font-medium text-sm">{s.nombre_sede}</TableCell>
                        <TableCell className="tabular-nums text-sm">{s.ordenes}</TableCell>
                        <TableCell className="tabular-nums font-medium text-sm">{formatCurrency(s.total)}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </>
          )}
        </TabsContent>
      </Tabs>
    </div>
  );
}
