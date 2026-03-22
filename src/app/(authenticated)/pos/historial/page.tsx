import type { Metadata } from "next";
import { PosHistorialPage } from "@/features/pos/historial/components/PosHistorialPage";

export const metadata: Metadata = { title: "Historial de Ordenes" };

export default function Page() {
  return <PosHistorialPage />;
}
