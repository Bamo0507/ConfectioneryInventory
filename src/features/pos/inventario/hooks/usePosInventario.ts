"use client";

import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { getPosInventario } from "@/features/pos/pos-inventario-api";

export function usePosInventario() {
  const sedeId = typeof window !== "undefined" ? (localStorage.getItem("sede_id") ?? "") : "";
  const [busqueda, setBusqueda] = useState("");

  const { data: inventario = [], isLoading, error, refetch } = useQuery({
    queryKey: ["pos", "inventario", sedeId],
    queryFn: () => getPosInventario(sedeId),
    staleTime: 5 * 60 * 1000,
    enabled: Boolean(sedeId),
  });

  const filtrado = inventario.filter((i) =>
    busqueda === "" || (i.producto?.nombre ?? "").toLowerCase().includes(busqueda.toLowerCase())
  );

  return {
    inventario: filtrado,
    isLoading,
    error,
    refetch,
    busqueda,
    setBusqueda,
    sedeId,
  };
}
