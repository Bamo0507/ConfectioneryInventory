export type CategoriaProducto =
  | "Mochi"
  | "Dorayaki"
  | "Cheesecake"
  | "Bebidas"
  | "Taiyaki"
  | "Daifuku"
  | "Otros";

export const CATEGORIAS_PRODUCTO: CategoriaProducto[] = [
  "Mochi",
  "Dorayaki",
  "Cheesecake",
  "Bebidas",
  "Taiyaki",
  "Daifuku",
  "Otros",
];

export interface Producto {
  _id: string;
  nombre: string;
  nombre_japones?: string;
  descripcion: string;
  categoria: CategoriaProducto;
  precio_unitario: number;
  costo: number;
  imagen_url: string;
  activo: boolean;
  stock_minimo: number;
  created_at: string;
  updated_at: string;
}

export interface CreateProductoInput {
  nombre: string;
  nombre_japones?: string;
  descripcion: string;
  categoria: CategoriaProducto;
  precio_unitario: number;
  costo: number;
  imagen_url: string;
  activo: boolean;
  stock_minimo: number;
}

export type UpdateProductoInput = Partial<CreateProductoInput>;

export type StockStatus = "normal" | "bajo" | "agotado";

export function getStockStatus(cantidad: number, minimo: number): StockStatus {
  if (cantidad === 0) return "agotado";
  if (cantidad <= minimo) return "bajo";
  return "normal";
}

export const STOCK_STATUS_LABELS: Record<StockStatus, string> = {
  normal: "Normal",
  bajo: "Stock Bajo",
  agotado: "Agotado",
};

export const STOCK_STATUS_CLASSES: Record<
  StockStatus,
  { bg: string; text: string }
> = {
  normal: { bg: "bg-green-100", text: "text-green-800" },
  bajo: { bg: "bg-amber-100", text: "text-amber-800" },
  agotado: { bg: "bg-red-100", text: "text-red-800" },
};
