import type {
  InventarioSede,
  MovimientoInventario,
  AjusteInventarioInput,
  TransferenciaInput,
} from "@/features/shared/types/inventario.type";
import { mockDelay, mockId, mockPaginated } from "@/lib/mock/mock-utils";
import { MOCK_INVENTARIO, MOCK_MOVIMIENTOS } from "@/lib/mock/inventory.mock";

const inventarioStore: InventarioSede[] = [...MOCK_INVENTARIO];
const movimientosStore: MovimientoInventario[] = [...MOCK_MOVIMIENTOS];

export interface GetInventarioParams {
  sede_id?: string;
  producto_id?: string;
  search?: string;
  stockStatus?: "normal" | "bajo" | "agotado";
}

export interface GetMovimientosParams {
  page?: number;
  pageSize?: number;
  sede_id?: string;
  producto_id?: string;
  tipo?: string;
  fechaInicio?: string;
  fechaFin?: string;
}

// TODO: Replace mock with real API call
export async function getInventario(params: GetInventarioParams = {}): Promise<InventarioSede[]> {
  await mockDelay();

  let filtered = [...inventarioStore];

  if (params.sede_id) {
    filtered = filtered.filter((i) => i.sede_id === params.sede_id);
  }

  if (params.producto_id) {
    filtered = filtered.filter((i) => i.producto_id === params.producto_id);
  }

  if (params.search) {
    const q = params.search.toLowerCase();
    filtered = filtered.filter((i) =>
      i.producto?.nombre.toLowerCase().includes(q)
    );
  }

  if (params.stockStatus) {
    filtered = filtered.filter((i) => {
      const minimo = i.producto?.stock_minimo ?? 0;
      if (params.stockStatus === "agotado") return i.cantidad === 0;
      if (params.stockStatus === "bajo") return i.cantidad > 0 && i.cantidad <= minimo;
      return i.cantidad > minimo;
    });
  }

  return filtered;
}

// TODO: Replace mock with real API call
export async function getMovimientos(
  params: GetMovimientosParams = {}
): Promise<{ data: MovimientoInventario[]; total: number }> {
  await mockDelay();

  let filtered = [...movimientosStore];

  if (params.sede_id) filtered = filtered.filter((m) => m.sede_id === params.sede_id);
  if (params.producto_id) filtered = filtered.filter((m) => m.producto_id === params.producto_id);
  if (params.tipo) filtered = filtered.filter((m) => m.tipo === params.tipo);

  // Sort most recent first
  filtered.sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime());

  return mockPaginated(filtered, params.page ?? 1, params.pageSize ?? 20);
}

// TODO: Replace mock with real API call
export async function ajustarInventario(input: AjusteInventarioInput): Promise<void> {
  await mockDelay();

  const item = inventarioStore.find(
    (i) => i.producto_id === input.producto_id && i.sede_id === input.sede_id
  );

  if (item) {
    const delta =
      input.tipo === "Compra" || input.tipo === "Transferencia_entrada"
        ? Math.abs(input.cantidad)
        : -Math.abs(input.cantidad);
    item.cantidad = Math.max(0, item.cantidad + delta);
  }

  movimientosStore.unshift({
    _id: mockId(),
    ...input,
    usuario_id: mockId(),
    created_at: new Date().toISOString(),
  });
}

// TODO: Replace mock with real API call
export async function transferirInventario(input: TransferenciaInput): Promise<void> {
  await mockDelay();

  for (const { producto_id, cantidad } of input.productos) {
    const origen = inventarioStore.find(
      (i) => i.producto_id === producto_id && i.sede_id === input.sede_origen_id
    );
    const destino = inventarioStore.find(
      (i) => i.producto_id === producto_id && i.sede_id === input.sede_destino_id
    );

    if (origen) origen.cantidad = Math.max(0, origen.cantidad - cantidad);
    if (destino) destino.cantidad += cantidad;
  }
}
