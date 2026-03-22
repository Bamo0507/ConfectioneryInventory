import type { Metadata } from "next";
import { LoginForm } from "@/features/auth/components/LoginForm";

export const metadata: Metadata = {
  title: "Iniciar Sesión — Sakura Pastelería",
};

export default function Page() {
  return <LoginForm />;
}
