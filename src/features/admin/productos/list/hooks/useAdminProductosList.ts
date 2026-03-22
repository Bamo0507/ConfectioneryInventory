"use client";

import { useState } from "react";
import { useQuery, useMutation, useQueryClient, keepPreviousData } from "@tanstack/react-query";
import { toast } from "sonner";
import {
  getProductos,
  createProducto,
  updateProducto,
  deleteProducto,
} from "@/features/admin/admin-productos-api";
import type { CreateProductoInput } from "@/features/shared/types/producto.type";

export function useAdminProductosList() {
  const queryClient = useQueryClient();
  const [search, setSearchRaw] = useState("");
  const [categoria, setCategoriaRaw] = useState<string | undefined>();
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);

  const { data, isLoading, isFetching, error, refetch } = useQuery({
    queryKey: ["admin", "productos", "list", { search, categoria, currentPage, pageSize }],
    queryFn: () => getProductos({ search, categoria, page: currentPage, pageSize }),
    staleTime: 2 * 60 * 1000,
    placeholderData: keepPreviousData,
  });

  const productos = data?.data ?? [];
  const total = data?.total ?? 0;
  const totalPages = Math.max(1, Math.ceil(total / pageSize));

  const { mutate: createItem, isPending: isCreating } = useMutation({
    mutationFn: (input: CreateProductoInput) => createProducto(input),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: ["admin", "productos", "list"] });
      toast.success("Producto creado exitosamente");
    },
    onError: (err: Error) => toast.error(err.message),
  });

  const { mutate: updateItem, isPending: isUpdating } = useMutation({
    mutationFn: ({ id, input }: { id: string; input: Partial<CreateProductoInput> }) =>
      updateProducto(id, input),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: ["admin", "productos", "list"] });
      toast.success("Producto actualizado");
    },
    onError: (err: Error) => toast.error(err.message),
  });

  const { mutate: deleteItem, isPending: isDeleting } = useMutation({
    mutationFn: (id: string) => deleteProducto(id),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: ["admin", "productos", "list"] });
      toast.success("Producto eliminado");
    },
    onError: (err: Error) => toast.error(err.message),
  });

  const setSearch = (v: string) => { setSearchRaw(v); setCurrentPage(1); };
  const setCategoria = (v: string | undefined) => { setCategoriaRaw(v); setCurrentPage(1); };
  const clearFilters = () => { setSearchRaw(""); setCategoriaRaw(undefined); setCurrentPage(1); };
  const handlePageSizeChange = (s: number) => { setPageSize(s); setCurrentPage(1); };

  return {
    productos,
    isLoading: isLoading || isFetching,
    error,
    refetch,
    search,
    setSearch,
    categoria,
    setCategoria,
    hasFilters: !!(search || categoria),
    clearFilters,
    currentPage,
    pageSize,
    total,
    totalPages,
    onPageChange: setCurrentPage,
    onPageSizeChange: handlePageSizeChange,
    createItem,
    isCreating,
    updateItem,
    isUpdating,
    deleteItem,
    isDeleting,
  };
}
