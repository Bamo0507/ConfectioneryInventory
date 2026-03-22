import type { Orden, CreateOrdenInput } from "@/features/shared/types/orden.type";
import type { Producto } from "@/features/shared/types/producto.type";
import { mockDelay, mockId, mockPaginated } from "@/lib/mock/mock-utils";
import { MOCK_ORDENES } from "@/lib/mock/orders.mock";
import { MOCK_PRODUCTOS } from "@/lib/mock/products.mock";
import { MOCK_SEDES } from "@/lib/mock/locations.mock";

const store: Orden[] = [...MOCK_ORDENES];
let ordenCounter = 1081;

export interface GetPosOrdenesParams {
  page?: number;
  pageSize?: number;
  sede_id?: string;
  fechaInicio?: string;
  fechaFin?: string;
}

// TODO: Replace mock with real API call
export async function getPosOrdenes(
  params: GetPosOrdenesParams = {}
): Promise<{ data: Orden[]; total: number }> {
  await mockDelay();

  let filtered = [...store];

  if (params.sede_id) {
    filtered = filtered.filter((o) => o.sede_id === params.sede_id);
  }

  filtered.sort(
    (a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
  );

  return mockPaginated(filtered, params.page ?? 1, params.pageSize ?? 20);
}

// TODO: Replace mock with real API call
export async function getPosOrdenById(id: string): Promise<Orden> {
  await mockDelay();
  const orden = store.find((o) => o._id === id);
  if (!orden) throw new Error("Orden no encontrada");
  return orden;
}

// TODO: Replace mock with real API call
export async function getProductosDisponibles(_sede_id?: string): Promise<Producto[]> {
  await mockDelay(150);
  // Return all active products for the POS
  return MOCK_PRODUCTOS.filter((p) => p.activo);
}

// TODO: Replace mock with real API call
export async function crearOrden(input: CreateOrdenInput): Promise<Orden> {
  await mockDelay();

  const nombre_usuario =
    typeof window !== "undefined"
      ? (localStorage.getItem("nombre_usuario") ?? "Cajero")
      : "Cajero";

  const sede = MOCK_SEDES.find((s) => s._id === input.sede_id);
  const productosDetalle = input.productos.map((item) => {
    const producto = MOCK_PRODUCTOS.find((p) => p._id === item.producto_id);
    if (!producto) throw new Error("Producto no encontrado");
    return {
      producto_id: item.producto_id,
      nombre: producto.nombre,
      precio_unitario: producto.precio_unitario,
      cantidad: item.cantidad,
      subtotal:
        Math.round(producto.precio_unitario * item.cantidad * 100) / 100,
    };
  });

  const subtotal = productosDetalle.reduce((sum, p) => sum + p.subtotal, 0);

  const nueva: Orden = {
    _id: mockId(),
    numero_orden: ordenCounter++,
    sede_id: input.sede_id,
    usuario_id: mockId(),
    productos: productosDetalle,
    subtotal: Math.round(subtotal * 100) / 100,
    total: Math.round(subtotal * 100) / 100,
    metodo_pago: input.metodo_pago,
    estado: "Completada",
    nombre_sede: sede?.nombre ?? "Sede",
    nombre_usuario,
    created_at: new Date().toISOString(),
  };

  store.unshift(nueva);
  return nueva;
}

// TODO: Replace mock with real API call
export async function cancelarPosOrden(id: string): Promise<void> {
  await mockDelay();
  const orden = store.find((o) => o._id === id);
  if (orden) orden.estado = "Cancelada";
}
