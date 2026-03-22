import type { AuthUser, TipoUsuario } from "@/features/shared/types/usuario.type";
import { mockDelay, mockId } from "@/lib/mock/mock-utils";

export interface LoginInput {
  nombre_usuario: string;
  password: string;
}

// TODO: Replace mock with real API call
export async function loginUser(input: LoginInput): Promise<AuthUser> {
  await mockDelay();

  // Mock credentials: admin/admin123, yuki.ramirez/pos123, etc.
  const MOCK_USERS: Record<
    string,
    { password: string; tipo_usuario: TipoUsuario; sede_id?: string; nombre_sede?: string }
  > = {
    admin: { password: "admin123", tipo_usuario: "admin" },
    "carlos.supervisor": { password: "admin123", tipo_usuario: "admin" },
    "yuki.ramirez": {
      password: "pos123",
      tipo_usuario: "pos",
      sede_id: mockId(),
      nombre_sede: "Sakura — Zona 10",
    },
    "hana.morales": {
      password: "pos123",
      tipo_usuario: "pos",
      sede_id: mockId(),
      nombre_sede: "Sakura — Oakland Mall",
    },
    "kenji.lopez": {
      password: "pos123",
      tipo_usuario: "pos",
      sede_id: mockId(),
      nombre_sede: "Sakura — Cayalá",
    },
  };

  const user = MOCK_USERS[input.nombre_usuario];

  if (!user || user.password !== input.password) {
    throw new Error("Usuario o contraseña incorrectos");
  }

  return {
    _id: mockId(),
    nombre_usuario: input.nombre_usuario,
    tipo_usuario: user.tipo_usuario,
    sede_id: user.sede_id,
    nombre_sede: user.nombre_sede,
  };
}
