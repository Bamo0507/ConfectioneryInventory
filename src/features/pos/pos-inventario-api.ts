import type { InventarioSede } from "@/features/shared/types/inventario.type";
import { mockDelay } from "@/lib/mock/mock-utils";
import { MOCK_INVENTARIO } from "@/lib/mock/inventory.mock";

// TODO: Replace mock with real API call
export async function getPosInventario(sede_id: string): Promise<InventarioSede[]> {
  await mockDelay();
  return MOCK_INVENTARIO.filter((i) => i.sede_id === sede_id);
}
