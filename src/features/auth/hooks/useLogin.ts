"use client";

import { useMutation } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { loginUser, type LoginInput } from "../auth-api";

export function useLogin() {
  const router = useRouter();

  const { mutate: login, isPending } = useMutation({
    mutationFn: (input: LoginInput) => loginUser(input),
    onSuccess: (user) => {
      localStorage.setItem("_id", user._id);
      localStorage.setItem("nombre_usuario", user.nombre_usuario);
      localStorage.setItem("tipo_usuario", user.tipo_usuario);
      if (user.sede_id) {
        localStorage.setItem("sede_id", user.sede_id);
      }
      if (user.nombre_sede) {
        localStorage.setItem("nombre_sede", user.nombre_sede);
      }

      if (user.tipo_usuario === "admin") {
        router.push("/admin/dashboard");
      } else {
        router.push("/pos/nueva-orden");
      }
    },
    onError: (error: Error) => {
      toast.error(error.message ?? "Error al iniciar sesión");
    },
  });

  return { login, isPending };
}
