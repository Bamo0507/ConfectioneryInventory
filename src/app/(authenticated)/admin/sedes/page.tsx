import type { Metadata } from "next";
import { AdminSedesListPage } from "@/features/admin/sedes/list/components/AdminSedesListPage";

export const metadata: Metadata = { title: "Sedes" };

export default function Page() {
  return <AdminSedesListPage />;
}
