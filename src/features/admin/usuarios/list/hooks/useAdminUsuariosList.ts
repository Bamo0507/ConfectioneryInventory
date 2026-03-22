"use client";

import { useState } from "react";
import { useQuery, useMutation, useQueryClient, keepPreviousData } from "@tanstack/react-query";
import { toast } from "sonner";
import { getUsuarios, createUsuario, updateUsuario, deleteUsuario } from "@/features/admin/admin-usuarios-api";
import type { CreateUsuarioInput, UpdateUsuarioInput } from "@/features/shared/types/usuario.type";

export function useAdminUsuariosList() {
  const queryClient = useQueryClient();
  const [search, setSearchRaw] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);

  const { data, isLoading, isFetching, error, refetch } = useQuery({
    queryKey: ["admin", "usuarios", "list", { search, currentPage, pageSize }],
    queryFn: () => getUsuarios({ search, page: currentPage, pageSize }),
    staleTime: 2 * 60 * 1000,
    placeholderData: keepPreviousData,
  });

  const usuarios = data?.data ?? [];
  const total = data?.total ?? 0;
  const totalPages = Math.max(1, Math.ceil(total / pageSize));

  const { mutate: createItem, isPending: isCreating } = useMutation({
    mutationFn: (input: CreateUsuarioInput) => createUsuario(input),
    onSuccess: () => { void queryClient.invalidateQueries({ queryKey: ["admin", "usuarios"] }); toast.success("Usuario creado"); },
    onError: (err: Error) => toast.error(err.message),
  });

  const { mutate: updateItem, isPending: isUpdating } = useMutation({
    mutationFn: ({ id, input }: { id: string; input: UpdateUsuarioInput }) => updateUsuario(id, input),
    onSuccess: () => { void queryClient.invalidateQueries({ queryKey: ["admin", "usuarios"] }); toast.success("Usuario actualizado"); },
    onError: (err: Error) => toast.error(err.message),
  });

  const { mutate: deleteItem } = useMutation({
    mutationFn: (id: string) => deleteUsuario(id),
    onSuccess: () => { void queryClient.invalidateQueries({ queryKey: ["admin", "usuarios"] }); toast.success("Usuario eliminado"); },
    onError: (err: Error) => toast.error(err.message),
  });

  const setSearch = (v: string) => { setSearchRaw(v); setCurrentPage(1); };

  return {
    usuarios, isLoading: isLoading || isFetching, error, refetch,
    search, setSearch, hasFilters: !!search, clearFilters: () => setSearch(""),
    currentPage, pageSize, total, totalPages,
    onPageChange: setCurrentPage,
    onPageSizeChange: (s: number) => { setPageSize(s); setCurrentPage(1); },
    createItem, isCreating, updateItem, isUpdating, deleteItem,
  };
}
