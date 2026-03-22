"use client";

import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { getOrdenById, cancelarOrden } from "@/features/admin/admin-ordenes-api";

export function useAdminOrdenDetail(id: string) {
  const queryClient = useQueryClient();

  const { data: orden, isLoading, error } = useQuery({
    queryKey: ["admin", "ordenes", "detail", id],
    queryFn: () => getOrdenById(id),
    staleTime: 5 * 60 * 1000,
  });

  const { mutate: cancelar, isPending: isCancelling } = useMutation({
    mutationFn: () => cancelarOrden(id),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: ["admin", "ordenes"] });
      toast.success("Orden cancelada");
    },
    onError: (err: Error) => toast.error(err.message),
  });

  return { orden, isLoading, error, cancelar, isCancelling };
}
