import type { Metadata } from "next";
import { AdminReportesPage } from "@/features/admin/reportes/components/AdminReportesPage";

export const metadata: Metadata = { title: "Reportes" };

export default function Page() {
  return <AdminReportesPage />;
}
