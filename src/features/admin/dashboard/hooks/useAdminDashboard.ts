"use client";

import { useQuery } from "@tanstack/react-query";
import { getDashboardData } from "@/features/admin/admin-dashboard-api";

export function useAdminDashboard() {
  const { data, isLoading, error, refetch } = useQuery({
    queryKey: ["admin", "dashboard"],
    queryFn: getDashboardData,
    staleTime: 2 * 60 * 1000,
  });

  return {
    data,
    isLoading,
    error,
    refetch,
  };
}
