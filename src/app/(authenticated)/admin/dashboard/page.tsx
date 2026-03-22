import type { Metadata } from "next";
import { AdminDashboardPage } from "@/features/admin/dashboard/components/AdminDashboardPage";

export const metadata: Metadata = { title: "Dashboard" };

export default function Page() {
  return <AdminDashboardPage />;
}
