import type { DashboardData } from "@/features/shared/types/dashboard.type";
import { mockDelay } from "@/lib/mock/mock-utils";
import { MOCK_DASHBOARD_DATA } from "@/lib/mock/dashboard.mock";

// TODO: Replace mock with real API call
export async function getDashboardData(): Promise<DashboardData> {
  await mockDelay();
  return MOCK_DASHBOARD_DATA;
}
