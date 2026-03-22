import type { Metadata } from "next";
import { PosNuevaOrdenPage } from "@/features/pos/nueva-orden/components/PosNuevaOrdenPage";

export const metadata: Metadata = { title: "Nueva Orden" };

export default function Page() {
  return <PosNuevaOrdenPage />;
}
