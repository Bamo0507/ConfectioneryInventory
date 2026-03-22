import type { Usuario } from "@/features/shared/types/usuario.type";
import { MOCK_SEDES } from "./locations.mock";
import { mockId } from "./mock-utils";

export const MOCK_USUARIOS: Usuario[] = [
  {
    _id: mockId(),
    nombre_completo: "Administrador Principal",
    nombre_usuario: "admin",
    tipo_usuario: "admin",
    activo: true,
  },
  {
    _id: mockId(),
    nombre_completo: "Yuki Ramírez",
    nombre_usuario: "yuki.ramirez",
    tipo_usuario: "pos",
    sede_asignada: MOCK_SEDES[0]._id,
    activo: true,
    sede: MOCK_SEDES[0],
  },
  {
    _id: mockId(),
    nombre_completo: "Hana Morales",
    nombre_usuario: "hana.morales",
    tipo_usuario: "pos",
    sede_asignada: MOCK_SEDES[1]._id,
    activo: true,
    sede: MOCK_SEDES[1],
  },
  {
    _id: mockId(),
    nombre_completo: "Kenji López",
    nombre_usuario: "kenji.lopez",
    tipo_usuario: "pos",
    sede_asignada: MOCK_SEDES[2]._id,
    activo: true,
    sede: MOCK_SEDES[2],
  },
  {
    _id: mockId(),
    nombre_completo: "Sakura Cifuentes",
    nombre_usuario: "sakura.cifuentes",
    tipo_usuario: "pos",
    sede_asignada: MOCK_SEDES[3]._id,
    activo: false,
    sede: MOCK_SEDES[3],
  },
  {
    _id: mockId(),
    nombre_completo: "Ana García",
    nombre_usuario: "ana.garcia",
    tipo_usuario: "pos",
    sede_asignada: MOCK_SEDES[0]._id,
    activo: true,
    sede: MOCK_SEDES[0],
  },
  {
    _id: mockId(),
    nombre_completo: "Carlos Supervisor",
    nombre_usuario: "carlos.supervisor",
    tipo_usuario: "admin",
    activo: true,
  },
];
