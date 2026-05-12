import { useQuery } from '@tanstack/react-query';
import { QUERY_KEYS } from '@/config/constants';
import { dashboardApi } from '../api/dashboard.api';

export function useDashboardOverview() {
  return useQuery({
    queryKey: QUERY_KEYS.DASHBOARD.OVERVIEW,
    queryFn: dashboardApi.getOverview,
  });
}
