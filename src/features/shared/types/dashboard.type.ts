export interface DashboardKPIs {
  ventas_hoy: number;
  ordenes_hoy: number;
  ticket_promedio: number;
  productos_bajo_stock: number;
}

export interface VentasPorSede {
  sede_id: string;
  nombre_sede: string;
  total: number;
  ordenes: number;
}

export interface VentasPorCategoria {
  categoria: string;
  total: number;
  cantidad: number;
}

export interface VentasDiarias {
  fecha: string;
  total: number;
  ordenes: number;
}

export interface ProductoMasVendido {
  producto_id: string;
  nombre: string;
  cantidad_vendida: number;
  revenue: number;
  imagen_url?: string;
}

export interface AlertaStock {
  producto_id: string;
  nombre_producto: string;
  sede_id: string;
  nombre_sede: string;
  cantidad: number;
  stock_minimo: number;
}

export interface DashboardData {
  kpis: DashboardKPIs;
  ventas_por_sede: VentasPorSede[];
  ventas_por_categoria: VentasPorCategoria[];
  tendencia_semanal: VentasDiarias[];
  top_productos: ProductoMasVendido[];
  alertas_stock: AlertaStock[];
}
