import type { Orden } from "@/features/shared/types/orden.type";
import { MOCK_SEDES } from "./locations.mock";
import { MOCK_PRODUCTOS } from "./products.mock";
import { mockId, randomItem, randomInt, randomFloat, hoursAgo } from "./mock-utils";

const MESEROS = ["Ana García", "Carlos Pérez", "María López", "Juan Martínez", "Sofia Chen"];

function generateOrder(
  index: number,
  hoursBack: number,
  sedeIndex?: number,
): Orden {
  const sede = sedeIndex !== undefined ? MOCK_SEDES[sedeIndex] : randomItem(MOCK_SEDES.filter(s => s.activa));
  const productos = Array.from({ length: randomInt(1, 4) }, () => {
    const producto = randomItem(MOCK_PRODUCTOS);
    const cantidad = randomInt(1, 3);
    return {
      producto_id: producto._id,
      nombre: producto.nombre,
      precio_unitario: producto.precio_unitario,
      cantidad,
      subtotal: Math.round(producto.precio_unitario * cantidad * 100) / 100,
    };
  });

  const subtotal = productos.reduce((sum, p) => sum + p.subtotal, 0);
  const estado = index % 12 === 0 ? "Cancelada" : index % 8 === 0 ? "Pendiente" : "Completada";

  return {
    _id: mockId(),
    numero_orden: 1000 + index,
    sede_id: sede._id,
    usuario_id: mockId(),
    productos,
    subtotal: Math.round(subtotal * 100) / 100,
    total: Math.round(subtotal * 100) / 100,
    metodo_pago: randomItem(["Efectivo", "Tarjeta", "Transferencia"] as const),
    estado,
    nombre_sede: sede.nombre,
    nombre_usuario: randomItem(MESEROS),
    created_at: hoursAgo(hoursBack),
  };
}

export const MOCK_ORDENES: Orden[] = Array.from({ length: 80 }, (_, i) =>
  generateOrder(i + 1, i * 2 + randomFloat(0, 4)),
);
