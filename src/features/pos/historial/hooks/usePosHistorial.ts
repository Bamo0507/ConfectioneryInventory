"use client";

import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { keepPreviousData } from "@tanstack/react-query";
import { toast } from "sonner";
import { getPosOrdenes, getPosOrdenById, cancelarPosOrden } from "@/features/pos/pos-ordenes-api";
import type { Orden } from "@/features/shared/types/orden.type";

export function usePosHistorial() {
  const queryClient = useQueryClient();
  const sedeId = typeof window !== "undefined" ? (localStorage.getItem("sede_id") ?? undefined) : undefined;

  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(20);
  const [detalleOrdenId, setDetalleOrdenId] = useState<string | null>(null);

  const { data, isLoading, isFetching, error, refetch } = useQuery({
    queryKey: ["pos", "ordenes", { sedeId, currentPage, pageSize }],
    queryFn: () => getPosOrdenes({ sede_id: sedeId, page: currentPage, pageSize }),
    staleTime: 2 * 60 * 1000,
    placeholderData: keepPreviousData,
  });

  const { data: detalleOrden, isLoading: loadingDetalle } = useQuery({
    queryKey: ["pos", "ordenes", "detail", detalleOrdenId],
    queryFn: () => getPosOrdenById(detalleOrdenId!),
    enabled: Boolean(detalleOrdenId),
    staleTime: 5 * 60 * 1000,
  });

  const { mutate: cancelar, isPending: isCancelando } = useMutation({
    mutationFn: (id: string) => cancelarPosOrden(id),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: ["pos", "ordenes"] });
      toast.success("Orden cancelada");
      setDetalleOrdenId(null);
    },
    onError: (err: Error) => toast.error(err.message),
  });

  const ordenes: Orden[] = data?.data ?? [];
  const total = data?.total ?? 0;
  const totalPages = Math.max(1, Math.ceil(total / pageSize));

  return {
    ordenes,
    isLoading: isLoading || isFetching,
    error,
    refetch,
    total,
    totalPages,
    currentPage,
    pageSize,
    onPageChange: (p: number) => setCurrentPage(p),
    onPageSizeChange: (s: number) => { setPageSize(s); setCurrentPage(1); },
    // Detail
    detalleOrdenId,
    setDetalleOrdenId,
    detalleOrden,
    loadingDetalle,
    cancelar,
    isCancelando,
  };
}
