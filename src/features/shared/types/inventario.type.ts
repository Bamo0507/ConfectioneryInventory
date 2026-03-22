import type { Producto } from "./producto.type";
import type { Sede } from "./sede.type";

export type TipoMovimiento =
  | "Compra"
  | "Venta"
  | "Merma"
  | "Transferencia_entrada"
  | "Transferencia_salida"
  | "Ajuste";

export const TIPOS_MOVIMIENTO: TipoMovimiento[] = [
  "Compra",
  "Venta",
  "Merma",
  "Transferencia_entrada",
  "Transferencia_salida",
  "Ajuste",
];

export const TIPOS_MOVIMIENTO_MANUAL: TipoMovimiento[] = [
  "Compra",
  "Merma",
  "Ajuste",
];

export const TIPO_MOVIMIENTO_LABELS: Record<TipoMovimiento, string> = {
  Compra: "Compra",
  Venta: "Venta",
  Merma: "Merma / Pérdida",
  Transferencia_entrada: "Transferencia (Entrada)",
  Transferencia_salida: "Transferencia (Salida)",
  Ajuste: "Ajuste Manual",
};

export interface InventarioSede {
  _id: string;
  producto_id: string;
  sede_id: string;
  cantidad: number;
  producto?: Producto;
  sede?: Sede;
}

export interface MovimientoInventario {
  _id: string;
  producto_id: string;
  sede_id: string;
  tipo: TipoMovimiento;
  cantidad: number; // positive = in, negative = out
  motivo: string;
  usuario_id: string;
  nombre_producto?: string;
  nombre_sede?: string;
  nombre_usuario?: string;
  created_at: string;
}

export interface AjusteInventarioInput {
  producto_id: string;
  sede_id: string;
  tipo: TipoMovimiento;
  cantidad: number;
  motivo: string;
}

export interface TransferenciaInput {
  sede_origen_id: string;
  sede_destino_id: string;
  productos: { producto_id: string; cantidad: number }[];
}

export interface StockPorSede {
  sede_id: string;
  nombre_sede: string;
  cantidad: number;
  producto_id: string;
}
