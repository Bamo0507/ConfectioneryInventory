"use client";

import { useState } from "react";
import { useQuery, useMutation, useQueryClient, keepPreviousData } from "@tanstack/react-query";
import { toast } from "sonner";
import { getSedes, createSede, updateSede, deleteSede } from "@/features/admin/admin-sedes-api";
import type { CreateSedeInput } from "@/features/shared/types/sede.type";

export function useAdminSedesList() {
  const queryClient = useQueryClient();
  const [search, setSearchRaw] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);

  const { data, isLoading, isFetching, error, refetch } = useQuery({
    queryKey: ["admin", "sedes", "list", { search, currentPage, pageSize }],
    queryFn: () => getSedes({ search, page: currentPage, pageSize }),
    staleTime: 2 * 60 * 1000,
    placeholderData: keepPreviousData,
  });

  const sedes = data?.data ?? [];
  const total = data?.total ?? 0;
  const totalPages = Math.max(1, Math.ceil(total / pageSize));

  const { mutate: createItem, isPending: isCreating } = useMutation({
    mutationFn: (input: CreateSedeInput) => createSede(input),
    onSuccess: () => { void queryClient.invalidateQueries({ queryKey: ["admin", "sedes"] }); toast.success("Sede creada"); },
    onError: (err: Error) => toast.error(err.message),
  });

  const { mutate: updateItem, isPending: isUpdating } = useMutation({
    mutationFn: ({ id, input }: { id: string; input: Partial<CreateSedeInput> }) => updateSede(id, input),
    onSuccess: () => { void queryClient.invalidateQueries({ queryKey: ["admin", "sedes"] }); toast.success("Sede actualizada"); },
    onError: (err: Error) => toast.error(err.message),
  });

  const { mutate: deleteItem } = useMutation({
    mutationFn: (id: string) => deleteSede(id),
    onSuccess: () => { void queryClient.invalidateQueries({ queryKey: ["admin", "sedes"] }); toast.success("Sede eliminada"); },
    onError: (err: Error) => toast.error(err.message),
  });

  const setSearch = (v: string) => { setSearchRaw(v); setCurrentPage(1); };
  const handlePageSizeChange = (s: number) => { setPageSize(s); setCurrentPage(1); };

  return {
    sedes, isLoading: isLoading || isFetching, error, refetch,
    search, setSearch, hasFilters: !!search, clearFilters: () => setSearch(""),
    currentPage, pageSize, total, totalPages,
    onPageChange: setCurrentPage, onPageSizeChange: handlePageSizeChange,
    createItem, isCreating, updateItem, isUpdating, deleteItem,
  };
}
