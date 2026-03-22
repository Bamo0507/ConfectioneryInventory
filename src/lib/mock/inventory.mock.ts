import type { InventarioSede, MovimientoInventario } from "@/features/shared/types/inventario.type";
import { MOCK_SEDES } from "./locations.mock";
import { MOCK_PRODUCTOS } from "./products.mock";
import { mockId, randomInt, randomItem, daysAgo } from "./mock-utils";

const MOTIVOS_COMPRA = ["Compra semanal", "Reabastecimiento urgente", "Pedido mensual"];
const MOTIVOS_MERMA = ["Producto vencido", "Daño en almacén", "Error de preparación"];

/** Inventory stock per product per sede */
export const MOCK_INVENTARIO: InventarioSede[] = MOCK_SEDES.flatMap((sede) =>
  MOCK_PRODUCTOS.map((producto) => ({
    _id: mockId(),
    producto_id: producto._id,
    sede_id: sede._id,
    cantidad: randomInt(0, 60),
    producto,
    sede,
  }))
);

/** Movement history */
export const MOCK_MOVIMIENTOS: MovimientoInventario[] = Array.from(
  { length: 60 },
  (_, i) => {
    const producto = randomItem(MOCK_PRODUCTOS);
    const sede = randomItem(MOCK_SEDES);
    const tipo = randomItem(["Compra", "Venta", "Merma", "Ajuste"] as const);
    const esEntrada = tipo === "Compra";
    const cantidad = esEntrada ? randomInt(10, 50) : -randomInt(1, 15);

    return {
      _id: mockId(),
      producto_id: producto._id,
      sede_id: sede._id,
      tipo,
      cantidad,
      motivo: tipo === "Compra"
        ? randomItem(MOTIVOS_COMPRA)
        : tipo === "Merma"
          ? randomItem(MOTIVOS_MERMA)
          : tipo === "Venta"
            ? "Venta registrada en POS"
            : "Ajuste de inventario",
      usuario_id: mockId(),
      nombre_producto: producto.nombre,
      nombre_sede: sede.nombre,
      nombre_usuario: randomItem(["admin", "yuki.ramirez", "hana.morales"]),
      created_at: daysAgo(i * 0.5),
    };
  }
);
