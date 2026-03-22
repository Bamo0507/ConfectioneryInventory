import type { Metadata } from "next";
import { AdminUsuariosListPage } from "@/features/admin/usuarios/list/components/AdminUsuariosListPage";

export const metadata: Metadata = { title: "Usuarios" };

export default function Page() {
  return <AdminUsuariosListPage />;
}
