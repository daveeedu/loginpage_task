import { get } from '@/lib/api-client';
import { API_ENDPOINTS } from '@/services/api/endpoints';

export interface DashboardOverview {
  totalUsers: number;
  activeUsers: number;
  revenue: number;
  growth: number;
}

export const dashboardApi = {
  getOverview: () => get<DashboardOverview>(API_ENDPOINTS.DASHBOARD.OVERVIEW),
};
