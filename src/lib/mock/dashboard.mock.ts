import type { DashboardData } from "@/features/shared/types/dashboard.type";
import { MOCK_SEDES } from "./locations.mock";
import { MOCK_PRODUCTOS } from "./products.mock";
import { MOCK_INVENTARIO } from "./inventory.mock";

const activeSedes = MOCK_SEDES.filter((s) => s.activa);

function daysAgoStr(n: number): string {
  const d = new Date();
  d.setDate(d.getDate() - n);
  return d.toISOString().split("T")[0];
}

export const MOCK_DASHBOARD_DATA: DashboardData = {
  kpis: {
    ventas_hoy: 4230.5,
    ordenes_hoy: 38,
    ticket_promedio: 111.33,
    productos_bajo_stock: MOCK_INVENTARIO.filter(
      (inv) =>
        inv.producto &&
        inv.cantidad <= inv.producto.stock_minimo &&
        inv.cantidad > 0
    ).length,
  },

  ventas_por_sede: activeSedes.map((sede, i) => ({
    sede_id: sede._id,
    nombre_sede: sede.nombre,
    total: [12450.0, 9870.5, 15320.0][i] ?? 8000,
    ordenes: [112, 88, 145][i] ?? 70,
  })),

  ventas_por_categoria: [
    { categoria: "Mochi", total: 8200, cantidad: 442 },
    { categoria: "Cheesecake", total: 7500, cantidad: 214 },
    { categoria: "Bebidas", total: 5600, cantidad: 196 },
    { categoria: "Taiyaki", total: 4100, cantidad: 171 },
    { categoria: "Dorayaki", total: 3800, cantidad: 173 },
    { categoria: "Daifuku", total: 2900, cantidad: 132 },
    { categoria: "Otros", total: 1950, cantidad: 21 },
  ],

  tendencia_semanal: Array.from({ length: 7 }, (_, i) => ({
    fecha: daysAgoStr(6 - i),
    total: 3000 + Math.sin(i * 0.8) * 1200 + Math.random() * 500,
    ordenes: 25 + Math.floor(Math.sin(i * 0.8) * 10 + Math.random() * 5),
  })),

  top_productos: MOCK_PRODUCTOS.slice(0, 5).map((p, i) => ({
    producto_id: p._id,
    nombre: p.nombre,
    cantidad_vendida: [220, 185, 160, 142, 128][i],
    revenue: [4070, 3700, 5600, 3408, 3584][i],
    imagen_url: p.imagen_url,
  })),

  alertas_stock: MOCK_INVENTARIO.filter(
    (inv) =>
      inv.producto &&
      inv.cantidad <= inv.producto.stock_minimo
  )
    .slice(0, 8)
    .map((inv) => ({
      producto_id: inv.producto_id,
      nombre_producto: inv.producto!.nombre,
      sede_id: inv.sede_id,
      nombre_sede: inv.sede?.nombre ?? "",
      cantidad: inv.cantidad,
      stock_minimo: inv.producto!.stock_minimo,
    })),
};
