import type { Orden, EstadoOrden } from "@/features/shared/types/orden.type";
import { mockDelay, mockPaginated } from "@/lib/mock/mock-utils";
import { MOCK_ORDENES } from "@/lib/mock/orders.mock";

const store: Orden[] = [...MOCK_ORDENES];

export interface GetOrdenesParams {
  page?: number;
  pageSize?: number;
  sede_id?: string;
  estado?: EstadoOrden;
  metodo_pago?: string;
  fechaInicio?: string;
  fechaFin?: string;
  search?: string;
}

// TODO: Replace mock with real API call
export async function getOrdenes(
  params: GetOrdenesParams = {}
): Promise<{ data: Orden[]; total: number }> {
  await mockDelay();

  let filtered = [...store];

  if (params.sede_id) {
    filtered = filtered.filter((o) => o.sede_id === params.sede_id);
  }

  if (params.estado) {
    filtered = filtered.filter((o) => o.estado === params.estado);
  }

  if (params.metodo_pago) {
    filtered = filtered.filter((o) => o.metodo_pago === params.metodo_pago);
  }

  if (params.fechaInicio) {
    const from = new Date(params.fechaInicio);
    filtered = filtered.filter((o) => new Date(o.created_at) >= from);
  }

  if (params.fechaFin) {
    const to = new Date(params.fechaFin);
    filtered = filtered.filter((o) => new Date(o.created_at) <= to);
  }

  if (params.search) {
    const q = params.search.toLowerCase();
    filtered = filtered.filter(
      (o) =>
        String(o.numero_orden).includes(q) ||
        o.nombre_usuario.toLowerCase().includes(q) ||
        o.nombre_sede.toLowerCase().includes(q)
    );
  }

  // Sort most recent first
  filtered.sort(
    (a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
  );

  return mockPaginated(filtered, params.page ?? 1, params.pageSize ?? 10);
}

// TODO: Replace mock with real API call
export async function getOrdenById(id: string): Promise<Orden> {
  await mockDelay();
  const orden = store.find((o) => o._id === id);
  if (!orden) throw new Error("Orden no encontrada");
  return orden;
}

// TODO: Replace mock with real API call
export async function cancelarOrden(id: string): Promise<void> {
  await mockDelay();
  const orden = store.find((o) => o._id === id);
  if (orden) orden.estado = "Cancelada";
}
