import type {
  VentasDiarias,
  ProductoMasVendido,
  VentasPorSede,
} from "@/features/shared/types/dashboard.type";
import { MOCK_ORDENES } from "@/lib/mock/orders.mock";
import { MOCK_PRODUCTOS } from "@/lib/mock/products.mock";
import { mockDelay } from "@/lib/mock/mock-utils";

export interface ReporteVentasParams {
  fechaInicio?: string;
  fechaFin?: string;
  sede_id?: string;
}

export interface ReporteRentabilidad {
  producto_id: string;
  nombre: string;
  precio: number;
  costo: number;
  margen_pct: number;
  unidades_vendidas: number;
  ganancia_total: number;
}

export interface ReporteMerma {
  producto_id: string;
  nombre: string;
  sede_id: string;
  nombre_sede: string;
  cantidad_perdida: number;
  valor_perdido: number;
}

// TODO: Replace mock with real API call
export async function getReporteVentas(
  params: ReporteVentasParams = {}
): Promise<VentasDiarias[]> {
  await mockDelay();

  // Generate daily aggregation from mock orders
  const map = new Map<string, { total: number; ordenes: number }>();

  let filtered = MOCK_ORDENES.filter((o) => o.estado === "Completada");

  if (params.sede_id) {
    filtered = filtered.filter((o) => o.sede_id === params.sede_id);
  }

  for (const orden of filtered) {
    const fecha = orden.created_at.split("T")[0];
    const existing = map.get(fecha) ?? { total: 0, ordenes: 0 };
    map.set(fecha, {
      total: existing.total + orden.total,
      ordenes: existing.ordenes + 1,
    });
  }

  return Array.from(map.entries())
    .map(([fecha, v]) => ({ fecha, ...v }))
    .sort((a, b) => a.fecha.localeCompare(b.fecha))
    .slice(-30);
}

// TODO: Replace mock with real API call
export async function getTopProductos(
  _params: ReporteVentasParams = {}
): Promise<ProductoMasVendido[]> {
  await mockDelay();

  const map = new Map<string, { cantidad: number; revenue: number }>();

  for (const orden of MOCK_ORDENES.filter((o) => o.estado === "Completada")) {
    for (const item of orden.productos) {
      const existing = map.get(item.producto_id) ?? { cantidad: 0, revenue: 0 };
      map.set(item.producto_id, {
        cantidad: existing.cantidad + item.cantidad,
        revenue: existing.revenue + item.subtotal,
      });
    }
  }

  return Array.from(map.entries())
    .map(([producto_id, v]) => {
      const producto = MOCK_PRODUCTOS.find((p) => p._id === producto_id);
      return {
        producto_id,
        nombre: producto?.nombre ?? "Desconocido",
        cantidad_vendida: v.cantidad,
        revenue: Math.round(v.revenue * 100) / 100,
        imagen_url: producto?.imagen_url,
      };
    })
    .sort((a, b) => b.revenue - a.revenue)
    .slice(0, 20);
}

// TODO: Replace mock with real API call
export async function getReporteRentabilidad(): Promise<ReporteRentabilidad[]> {
  await mockDelay();

  return MOCK_PRODUCTOS.map((p) => {
    const unidades = Math.floor(Math.random() * 200) + 20;
    const ganancia = (p.precio_unitario - p.costo) * unidades;
    const margen = ((p.precio_unitario - p.costo) / p.precio_unitario) * 100;

    return {
      producto_id: p._id,
      nombre: p.nombre,
      precio: p.precio_unitario,
      costo: p.costo,
      margen_pct: Math.round(margen * 10) / 10,
      unidades_vendidas: unidades,
      ganancia_total: Math.round(ganancia * 100) / 100,
    };
  }).sort((a, b) => b.ganancia_total - a.ganancia_total);
}

// TODO: Replace mock with real API call
export async function getVentasPorSede(
  _params: ReporteVentasParams = {}
): Promise<VentasPorSede[]> {
  await mockDelay();

  const map = new Map<string, { total: number; ordenes: number; nombre: string }>();

  for (const orden of MOCK_ORDENES.filter((o) => o.estado === "Completada")) {
    const existing = map.get(orden.sede_id) ?? {
      total: 0,
      ordenes: 0,
      nombre: orden.nombre_sede,
    };
    map.set(orden.sede_id, {
      total: existing.total + orden.total,
      ordenes: existing.ordenes + 1,
      nombre: orden.nombre_sede,
    });
  }

  return Array.from(map.entries()).map(([sede_id, v]) => ({
    sede_id,
    nombre_sede: v.nombre,
    total: Math.round(v.total * 100) / 100,
    ordenes: v.ordenes,
  }));
}
