import type { Sede } from "@/features/shared/types/sede.type";
import { mockId } from "./mock-utils";

export const MOCK_SEDES: Sede[] = [
  {
    _id: mockId(),
    nombre: "Sakura — Zona 10",
    direccion: "7a Avenida 12-23, Zona 10, Guatemala City, Guatemala",
    telefono: "+502 2367-8901",
    encargado: "Yuki Ramírez",
    horario: "Lunes a Sábado 8:00 - 20:00, Domingo 10:00 - 18:00",
    activa: true,
  },
  {
    _id: mockId(),
    nombre: "Sakura — Oakland Mall",
    direccion: "Diagonal 6, 13-01, Zona 10, Oakland Mall, Local 215",
    telefono: "+502 2369-4512",
    encargado: "Hana Morales",
    horario: "Diario 10:00 - 21:00",
    activa: true,
  },
  {
    _id: mockId(),
    nombre: "Sakura — Cayalá",
    direccion: "Avenida Cayalá, Zona 16, Boulevard Cayalá, Local 8B",
    telefono: "+502 2244-7890",
    encargado: "Kenji López",
    horario: "Diario 9:00 - 21:00",
    activa: true,
  },
  {
    _id: mockId(),
    nombre: "Sakura — Miraflores",
    direccion: "Calzada Roosevelt 22-43, Zona 11, Centro Comercial Miraflores",
    telefono: "+502 2473-6621",
    encargado: "Sakura Cifuentes",
    horario: "Lunes a Sábado 9:00 - 20:00",
    activa: false,
  },
];
