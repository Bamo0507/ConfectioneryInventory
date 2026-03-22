import type { Metadata } from "next";
import { AdminInventarioPage } from "@/features/admin/inventario/components/AdminInventarioPage";

export const metadata: Metadata = { title: "Inventario" };

export default function Page() {
  return <AdminInventarioPage />;
}
