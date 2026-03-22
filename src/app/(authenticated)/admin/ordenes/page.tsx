import type { Metadata } from "next";
import { AdminOrdenesListPage } from "@/features/admin/ordenes/list/components/AdminOrdenesListPage";

export const metadata: Metadata = { title: "Ordenes" };

export default function Page() {
  return <AdminOrdenesListPage />;
}
