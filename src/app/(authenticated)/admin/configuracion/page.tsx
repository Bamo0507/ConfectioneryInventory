import type { Metadata } from "next";
import { AdminConfiguracionPage } from "@/features/admin/configuracion/components/AdminConfiguracionPage";

export const metadata: Metadata = { title: "Configuracion" };

export default function Page() {
  return <AdminConfiguracionPage />;
}
