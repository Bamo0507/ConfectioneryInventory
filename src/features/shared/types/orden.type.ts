export type MetodoPago = "Efectivo" | "Tarjeta" | "Transferencia";
export type EstadoOrden = "Completada" | "Cancelada" | "Pendiente";

export const METODOS_PAGO: MetodoPago[] = [
  "Efectivo",
  "Tarjeta",
  "Transferencia",
];

export const ESTADOS_ORDEN: EstadoOrden[] = [
  "Completada",
  "Cancelada",
  "Pendiente",
];

export interface OrdenProducto {
  producto_id: string;
  nombre: string;
  precio_unitario: number;
  cantidad: number;
  subtotal: number;
}

export interface Orden {
  _id: string;
  numero_orden: number;
  sede_id: string;
  usuario_id: string;
  productos: OrdenProducto[];
  subtotal: number;
  total: number;
  metodo_pago: MetodoPago;
  estado: EstadoOrden;
  nombre_sede: string;
  nombre_usuario: string;
  created_at: string;
}

export interface CreateOrdenInput {
  sede_id: string;
  productos: Pick<OrdenProducto, "producto_id" | "cantidad">[];
  metodo_pago: MetodoPago;
}

export const ESTADO_ORDEN_CLASSES: Record<
  EstadoOrden,
  { bg: string; text: string }
> = {
  Completada: { bg: "bg-green-100", text: "text-green-800" },
  Cancelada: { bg: "bg-red-100", text: "text-red-800" },
  Pendiente: { bg: "bg-amber-100", text: "text-amber-800" },
};

export const METODO_PAGO_LABELS: Record<MetodoPago, string> = {
  Efectivo: "Efectivo",
  Tarjeta: "Tarjeta de Crédito/Débito",
  Transferencia: "Transferencia Bancaria",
};
