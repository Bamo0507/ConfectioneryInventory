"use client";

import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { getReporteVentas, getTopProductos, getReporteRentabilidad, getVentasPorSede } from "@/features/admin/admin-reportes-api";
import { getAllSedes } from "@/features/admin/admin-sedes-api";

export function useAdminReportes() {
  const [activeTab, setActiveTab] = useState("ventas");
  const [sedeId, setSedeId] = useState<string | undefined>();

  const { data: sedes = [] } = useQuery({ queryKey: ["admin", "sedes", "all"], queryFn: getAllSedes, staleTime: 10 * 60 * 1000 });

  const { data: ventasDiarias = [], isLoading: loadingVentas } = useQuery({
    queryKey: ["admin", "reportes", "ventas", { sedeId }],
    queryFn: () => getReporteVentas({ sede_id: sedeId }),
    staleTime: 5 * 60 * 1000,
    enabled: activeTab === "ventas",
  });

  const { data: topProductos = [], isLoading: loadingProductos } = useQuery({
    queryKey: ["admin", "reportes", "productos"],
    queryFn: () => getTopProductos(),
    staleTime: 5 * 60 * 1000,
    enabled: activeTab === "productos",
  });

  const { data: rentabilidad = [], isLoading: loadingRentabilidad } = useQuery({
    queryKey: ["admin", "reportes", "rentabilidad"],
    queryFn: getReporteRentabilidad,
    staleTime: 5 * 60 * 1000,
    enabled: activeTab === "rentabilidad",
  });

  const { data: ventasPorSede = [], isLoading: loadingSede } = useQuery({
    queryKey: ["admin", "reportes", "sede"],
    queryFn: () => getVentasPorSede(),
    staleTime: 5 * 60 * 1000,
    enabled: activeTab === "sede",
  });

  return {
    activeTab, setActiveTab,
    sedes, sedeId, setSedeId,
    ventasDiarias, loadingVentas,
    topProductos, loadingProductos,
    rentabilidad, loadingRentabilidad,
    ventasPorSede, loadingSede,
  };
}
