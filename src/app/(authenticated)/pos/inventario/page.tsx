import type { Metadata } from "next";
import { PosInventarioPage } from "@/features/pos/inventario/components/PosInventarioPage";

export const metadata: Metadata = { title: "Inventario" };

export default function Page() {
  return <PosInventarioPage />;
}
