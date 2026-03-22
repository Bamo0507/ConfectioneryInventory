import type { Sede } from "./sede.type";

export type TipoUsuario = "admin" | "pos";

export interface Usuario {
  _id: string;
  nombre_completo: string;
  nombre_usuario: string;
  tipo_usuario: TipoUsuario;
  sede_asignada?: string;
  activo: boolean;
  sede?: Sede;
}

export interface CreateUsuarioInput {
  nombre_completo: string;
  nombre_usuario: string;
  password: string;
  tipo_usuario: TipoUsuario;
  sede_asignada?: string;
  activo: boolean;
}

export interface UpdateUsuarioInput {
  nombre_completo?: string;
  nombre_usuario?: string;
  password?: string;
  tipo_usuario?: TipoUsuario;
  sede_asignada?: string;
  activo?: boolean;
}

export interface AuthUser {
  _id: string;
  nombre_usuario: string;
  tipo_usuario: TipoUsuario;
  sede_id?: string;
  nombre_sede?: string;
}
