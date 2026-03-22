export interface Sede {
  _id: string;
  nombre: string;
  direccion: string;
  telefono: string;
  encargado: string;
  horario: string;
  activa: boolean;
}

export interface CreateSedeInput {
  nombre: string;
  direccion: string;
  telefono: string;
  encargado: string;
  horario: string;
  activa: boolean;
}

export type UpdateSedeInput = Partial<CreateSedeInput>;
