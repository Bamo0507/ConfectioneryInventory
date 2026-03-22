import type { Usuario, CreateUsuarioInput, UpdateUsuarioInput } from "@/features/shared/types/usuario.type";
import { mockDelay, mockId, mockPaginated } from "@/lib/mock/mock-utils";
import { MOCK_USUARIOS } from "@/lib/mock/users.mock";

const store: Usuario[] = [...MOCK_USUARIOS];

export interface GetUsuariosParams {
  page?: number;
  pageSize?: number;
  search?: string;
  tipo_usuario?: "admin" | "pos";
  activo?: boolean;
}

// TODO: Replace mock with real API call
export async function getUsuarios(
  params: GetUsuariosParams = {}
): Promise<{ data: Usuario[]; total: number }> {
  await mockDelay();

  let filtered = [...store];

  if (params.search) {
    const q = params.search.toLowerCase();
    filtered = filtered.filter(
      (u) =>
        u.nombre_completo.toLowerCase().includes(q) ||
        u.nombre_usuario.toLowerCase().includes(q)
    );
  }

  if (params.tipo_usuario) {
    filtered = filtered.filter((u) => u.tipo_usuario === params.tipo_usuario);
  }

  if (params.activo !== undefined) {
    filtered = filtered.filter((u) => u.activo === params.activo);
  }

  return mockPaginated(filtered, params.page ?? 1, params.pageSize ?? 10);
}

// TODO: Replace mock with real API call
export async function createUsuario(input: CreateUsuarioInput): Promise<Usuario> {
  await mockDelay();
  const nuevo: Usuario = {
    _id: mockId(),
    nombre_completo: input.nombre_completo,
    nombre_usuario: input.nombre_usuario,
    tipo_usuario: input.tipo_usuario,
    sede_asignada: input.sede_asignada,
    activo: input.activo,
  };
  store.push(nuevo);
  return nuevo;
}

// TODO: Replace mock with real API call
export async function updateUsuario(
  id: string,
  input: UpdateUsuarioInput
): Promise<Usuario> {
  await mockDelay();
  const idx = store.findIndex((u) => u._id === id);
  if (idx === -1) throw new Error("Usuario no encontrado");
  store[idx] = { ...store[idx], ...input };
  return store[idx];
}

// TODO: Replace mock with real API call
export async function deleteUsuario(id: string): Promise<void> {
  await mockDelay();
  const idx = store.findIndex((u) => u._id === id);
  if (idx !== -1) store.splice(idx, 1);
}
