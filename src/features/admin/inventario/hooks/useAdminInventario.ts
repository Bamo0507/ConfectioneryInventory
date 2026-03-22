"use client";

import { useState } from "react";
import { useQuery, useMutation, useQueryClient, keepPreviousData } from "@tanstack/react-query";
import { toast } from "sonner";
import { getInventario, getMovimientos, ajustarInventario } from "@/features/admin/admin-inventario-api";
import { getAllSedes } from "@/features/admin/admin-sedes-api";
import type { AjusteInventarioInput } from "@/features/shared/types/inventario.type";

export function useAdminInventario() {
  const queryClient = useQueryClient();
  const [activeTab, setActiveTab] = useState<"stock" | "movimientos">("stock");
  const [sedeId, setSedeId] = useState<string | undefined>();
  const [search, setSearch] = useState("");
  const [movPage, setMovPage] = useState(1);
  const [movPageSize] = useState(20);

  const { data: sedes = [] } = useQuery({
    queryKey: ["admin", "sedes", "all"],
    queryFn: getAllSedes,
    staleTime: 10 * 60 * 1000,
  });

  const { data: inventario = [], isLoading: isLoadingStock, error: stockError, refetch: refetchStock } = useQuery({
    queryKey: ["admin", "inventario", "stock", { sedeId, search }],
    queryFn: () => getInventario({ sede_id: sedeId, search }),
    staleTime: 2 * 60 * 1000,
  });

  const { data: movimientosData, isLoading: isLoadingMov, isFetching: isFetchingMov, error: movError, refetch: refetchMov } = useQuery({
    queryKey: ["admin", "inventario", "movimientos", { sedeId, movPage, movPageSize }],
    queryFn: () => getMovimientos({ sede_id: sedeId, page: movPage, pageSize: movPageSize }),
    staleTime: 2 * 60 * 1000,
    placeholderData: keepPreviousData,
  });

  const movimientos = movimientosData?.data ?? [];
  const movTotal = movimientosData?.total ?? 0;
  const movTotalPages = Math.max(1, Math.ceil(movTotal / movPageSize));

  const { mutate: ajustar, isPending: isAjustando } = useMutation({
    mutationFn: (input: AjusteInventarioInput) => ajustarInventario(input),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: ["admin", "inventario"] });
      toast.success("Inventario ajustado");
    },
    onError: (err: Error) => toast.error(err.message),
  });

  return {
    activeTab, setActiveTab,
    sedes, sedeId, setSedeId,
    search, setSearch,
    inventario, isLoadingStock, stockError, refetchStock,
    movimientos, isLoadingMov: isLoadingMov || isFetchingMov, movError, refetchMov,
    movPage, setMovPage, movPageSize, movTotal, movTotalPages,
    ajustar, isAjustando,
  };
}
