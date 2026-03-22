"use client";

import { useState } from "react";
import { useQuery, useMutation, useQueryClient, keepPreviousData } from "@tanstack/react-query";
import { toast } from "sonner";
import { getOrdenes, cancelarOrden } from "@/features/admin/admin-ordenes-api";
import { getAllSedes } from "@/features/admin/admin-sedes-api";
import type { EstadoOrden } from "@/features/shared/types/orden.type";

export function useAdminOrdenesList() {
  const queryClient = useQueryClient();
  const [search, setSearchRaw] = useState("");
  const [sedeId, setSedeIdRaw] = useState<string | undefined>();
  const [estado, setEstadoRaw] = useState<EstadoOrden | undefined>();
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);

  const { data: sedes = [] } = useQuery({ queryKey: ["admin", "sedes", "all"], queryFn: getAllSedes, staleTime: 10 * 60 * 1000 });

  const { data, isLoading, isFetching, error, refetch } = useQuery({
    queryKey: ["admin", "ordenes", "list", { search, sedeId, estado, currentPage, pageSize }],
    queryFn: () => getOrdenes({ search, sede_id: sedeId, estado, page: currentPage, pageSize }),
    staleTime: 2 * 60 * 1000,
    placeholderData: keepPreviousData,
  });

  const ordenes = data?.data ?? [];
  const total = data?.total ?? 0;
  const totalPages = Math.max(1, Math.ceil(total / pageSize));

  const { mutate: cancelar } = useMutation({
    mutationFn: (id: string) => cancelarOrden(id),
    onSuccess: () => { void queryClient.invalidateQueries({ queryKey: ["admin", "ordenes"] }); toast.success("Orden cancelada"); },
    onError: (err: Error) => toast.error(err.message),
  });

  const setSearch = (v: string) => { setSearchRaw(v); setCurrentPage(1); };
  const setSedeId = (v: string | undefined) => { setSedeIdRaw(v); setCurrentPage(1); };
  const setEstado = (v: EstadoOrden | undefined) => { setEstadoRaw(v); setCurrentPage(1); };
  const clearFilters = () => { setSearchRaw(""); setSedeIdRaw(undefined); setEstadoRaw(undefined); setCurrentPage(1); };
  const hasFilters = !!(search || sedeId || estado);

  return {
    ordenes, isLoading: isLoading || isFetching, error, refetch,
    sedes, search, setSearch, sedeId, setSedeId, estado, setEstado, hasFilters, clearFilters,
    currentPage, pageSize, total, totalPages,
    onPageChange: setCurrentPage,
    onPageSizeChange: (s: number) => { setPageSize(s); setCurrentPage(1); },
    cancelar,
  };
}
