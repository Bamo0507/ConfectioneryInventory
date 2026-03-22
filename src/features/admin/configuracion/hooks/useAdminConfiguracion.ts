"use client";

import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { getConfiguracion, updateConfiguracion } from "@/features/admin/admin-configuracion-api";
import type { ConfiguracionNegocio } from "@/features/shared/types/configuracion.type";

export function useAdminConfiguracion() {
  const queryClient = useQueryClient();

  const { data: config, isLoading, error } = useQuery({
    queryKey: ["admin", "configuracion"],
    queryFn: getConfiguracion,
    staleTime: 10 * 60 * 1000,
  });

  const { mutate: saveConfig, isPending: isSaving } = useMutation({
    mutationFn: (input: Partial<ConfiguracionNegocio>) => updateConfiguracion(input),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: ["admin", "configuracion"] });
      toast.success("Configuración guardada");
    },
    onError: (err: Error) => toast.error(err.message),
  });

  return { config, isLoading, error, saveConfig, isSaving };
}
