import type { Sede, CreateSedeInput, UpdateSedeInput } from "@/features/shared/types/sede.type";
import { mockDelay, mockId, mockPaginated } from "@/lib/mock/mock-utils";
import { MOCK_SEDES } from "@/lib/mock/locations.mock";

const store: Sede[] = [...MOCK_SEDES];

export interface GetSedesParams {
  page?: number;
  pageSize?: number;
  search?: string;
  activa?: boolean;
}

// TODO: Replace mock with real API call
export async function getSedes(
  params: GetSedesParams = {}
): Promise<{ data: Sede[]; total: number }> {
  await mockDelay();

  let filtered = [...store];

  if (params.search) {
    const q = params.search.toLowerCase();
    filtered = filtered.filter(
      (s) =>
        s.nombre.toLowerCase().includes(q) ||
        s.direccion.toLowerCase().includes(q) ||
        s.encargado.toLowerCase().includes(q)
    );
  }

  if (params.activa !== undefined) {
    filtered = filtered.filter((s) => s.activa === params.activa);
  }

  return mockPaginated(filtered, params.page ?? 1, params.pageSize ?? 10);
}

// TODO: Replace mock with real API call
export async function getSedeById(id: string): Promise<Sede> {
  await mockDelay();
  const sede = store.find((s) => s._id === id);
  if (!sede) throw new Error("Sede no encontrada");
  return sede;
}

// TODO: Replace mock with real API call
export async function getAllSedes(): Promise<Sede[]> {
  await mockDelay(100);
  return store.filter((s) => s.activa);
}

// TODO: Replace mock with real API call
export async function createSede(input: CreateSedeInput): Promise<Sede> {
  await mockDelay();
  const nueva: Sede = { _id: mockId(), ...input };
  store.push(nueva);
  return nueva;
}

// TODO: Replace mock with real API call
export async function updateSede(id: string, input: UpdateSedeInput): Promise<Sede> {
  await mockDelay();
  const idx = store.findIndex((s) => s._id === id);
  if (idx === -1) throw new Error("Sede no encontrada");
  store[idx] = { ...store[idx], ...input };
  return store[idx];
}

// TODO: Replace mock with real API call
export async function deleteSede(id: string): Promise<void> {
  await mockDelay();
  const idx = store.findIndex((s) => s._id === id);
  if (idx !== -1) store.splice(idx, 1);
}
