import type { Producto, CreateProductoInput, UpdateProductoInput } from "@/features/shared/types/producto.type";
import { mockDelay, mockId, mockPaginated } from "@/lib/mock/mock-utils";
import { MOCK_PRODUCTOS } from "@/lib/mock/products.mock";

// In-memory store for CRUD operations
const store: Producto[] = [...MOCK_PRODUCTOS];

export interface GetProductosParams {
  page?: number;
  pageSize?: number;
  search?: string;
  categoria?: string;
  stockStatus?: string;
  activo?: boolean;
}

// TODO: Replace mock with real API call
export async function getProductos(
  params: GetProductosParams = {}
): Promise<{ data: Producto[]; total: number }> {
  await mockDelay();

  let filtered = [...store];

  if (params.search) {
    const q = params.search.toLowerCase();
    filtered = filtered.filter(
      (p) =>
        p.nombre.toLowerCase().includes(q) ||
        p.descripcion.toLowerCase().includes(q)
    );
  }

  if (params.categoria) {
    filtered = filtered.filter((p) => p.categoria === params.categoria);
  }

  if (params.activo !== undefined) {
    filtered = filtered.filter((p) => p.activo === params.activo);
  }

  return mockPaginated(filtered, params.page ?? 1, params.pageSize ?? 10);
}

// TODO: Replace mock with real API call
export async function getProductoById(id: string): Promise<Producto> {
  await mockDelay();
  const producto = store.find((p) => p._id === id);
  if (!producto) throw new Error("Producto no encontrado");
  return producto;
}

// TODO: Replace mock with real API call
export async function createProducto(input: CreateProductoInput): Promise<Producto> {
  await mockDelay();
  const now = new Date().toISOString();
  const nuevo: Producto = {
    _id: mockId(),
    ...input,
    created_at: now,
    updated_at: now,
  };
  store.push(nuevo);
  return nuevo;
}

// TODO: Replace mock with real API call
export async function updateProducto(
  id: string,
  input: UpdateProductoInput
): Promise<Producto> {
  await mockDelay();
  const idx = store.findIndex((p) => p._id === id);
  if (idx === -1) throw new Error("Producto no encontrado");
  store[idx] = { ...store[idx], ...input, updated_at: new Date().toISOString() };
  return store[idx];
}

// TODO: Replace mock with real API call
export async function deleteProducto(id: string): Promise<void> {
  await mockDelay();
  const idx = store.findIndex((p) => p._id === id);
  if (idx !== -1) store.splice(idx, 1);
}
