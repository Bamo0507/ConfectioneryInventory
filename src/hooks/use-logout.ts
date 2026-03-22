"use client";

import { useRouter } from "next/navigation";
import { useCallback } from "react";

export function useLogout() {
  const router = useRouter();

  const logout = useCallback(() => {
    localStorage.removeItem("_id");
    localStorage.removeItem("nombre_usuario");
    localStorage.removeItem("tipo_usuario");
    localStorage.removeItem("sede_id");
    localStorage.removeItem("nombre_sede");
    router.push("/");
  }, [router]);

  return { logout };
}
