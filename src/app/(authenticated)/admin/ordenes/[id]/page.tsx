import type { Metadata } from "next";
import { AdminOrdenDetailPage } from "@/features/admin/ordenes/detail/components/AdminOrdenDetailPage";

export const metadata: Metadata = { title: "Detalle de Orden — Sakura Pastelería" };

export default async function Page({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return <AdminOrdenDetailPage id={id} />;
}
