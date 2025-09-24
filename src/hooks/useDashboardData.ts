import { useQuery, useQueryClient } from '@tanstack/react-query';
import { useCallback, useMemo } from 'react';
import { dashboardService, DashboardMetrics, ThreatActivity, RecentActivity } from '@/services/dashboardService';
import { formatDistanceToNow } from 'date-fns';

export const useDashboardData = () => {
  const queryClient = useQueryClient();

  // Fetch dashboard metrics with optimistic updates
  const {
    data: metrics,
    isLoading: metricsLoading,
    error: metricsError,
    refetch: refetchMetrics
  } = useQuery({
    queryKey: ['dashboardMetrics'],
    queryFn: async (): Promise<DashboardMetrics> => {
      try {
        const response = await dashboardService.getMetrics();
        return response;
      } catch (error) {
        console.error('Failed to fetch dashboard metrics:', error);
        // Return fallback data structure
        return {
          activeThreats: 0,
          activeJobs: 0,
          threatsByType: {} as Record<string, number>,
          threatsBySeverity: {} as Record<string, number>,
          systemHealth: {
            uptime: 0,
            cpuUsage: 0,
            memoryUsage: 0,
            diskUsage: 0
          }
        } as DashboardMetrics;
      }
    },
    refetchInterval: 30000, // Refetch every 30 seconds
    staleTime: 15000, // Consider data stale after 15 seconds
    gcTime: 300000, // Keep in cache for 5 minutes
    retry: 3,
    retryDelay: attemptIndex => Math.min(1000 * 2 ** attemptIndex, 30000)
  });

  // Fetch threat activity data
  const {
    data: threatActivity,
    isLoading: threatActivityLoading,
    error: threatActivityError,
    refetch: refetchThreatActivity
  } = useQuery({
    queryKey: ['threatActivity'],
    queryFn: async (): Promise<ThreatActivity> => {
      try {
        const response = await dashboardService.getThreatActivity();
        return response;
      } catch (error) {
        console.error('Failed to fetch threat activity:', error);
        return {
          labels: [],
          datasets: []
        };
      }
    },
    refetchInterval: 60000, // Refetch every minute
    staleTime: 30000,
    gcTime: 300000,
    retry: 3,
    retryDelay: attemptIndex => Math.min(1000 * 2 ** attemptIndex, 30000)
  });

  // Fetch recent activity
  const {
    data: recentActivity,
    isLoading: recentActivityLoading,
    error: recentActivityError,
    refetch: refetchRecentActivity
  } = useQuery({
    queryKey: ['recentActivity'],
    queryFn: async (): Promise<RecentActivity[]> => {
      try {
        const response = await dashboardService.getRecentActivities();
        return response;
      } catch (error) {
        console.error('Failed to fetch recent activity:', error);
        return [];
      }
    },
    refetchInterval: 30000,
    staleTime: 15000,
    gcTime: 300000,
    retry: 3,
    retryDelay: attemptIndex => Math.min(1000 * 2 ** attemptIndex, 30000)
  });

  // Refresh all data
  const refreshAllData = useCallback(async () => {
    await Promise.all([
      refetchMetrics(),
      refetchThreatActivity(),
      refetchRecentActivity()
    ]);
  }, [refetchMetrics, refetchThreatActivity, refetchRecentActivity]);

  // Clear cache and refresh
  const forcedRefresh = useCallback(async () => {
    queryClient.invalidateQueries({ queryKey: ['dashboardMetrics'] });
    queryClient.invalidateQueries({ queryKey: ['threatActivity'] });
    queryClient.invalidateQueries({ queryKey: ['recentActivity'] });
    await refreshAllData();
  }, [queryClient, refreshAllData]);

  // Computed values
  const isLoading = metricsLoading || threatActivityLoading || recentActivityLoading;
  const hasErrors = !!(metricsError || threatActivityError || recentActivityError);

  // Memoized formatted data
  const formattedData = useMemo(() => {
    const threatDistributionData = {
      labels: metrics?.threatsByType ? Object.keys(metrics.threatsByType).map(key => 
        key.split('_').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ')
      ) : [],
      datasets: [
        {
          data: metrics?.threatsByType ? Object.values(metrics.threatsByType) : [],
          backgroundColor: [
            '#ef4444', // red
            '#f97316', // orange
            '#eab308', // yellow
            '#22c55e', // green
            '#3b82f6', // blue
            '#8b5cf6', // purple
          ],
          borderWidth: 1,
        },
      ],
    };

    const severityDistributionData = {
      labels: metrics?.threatsBySeverity ? Object.keys(metrics.threatsBySeverity).map(key => 
        key.charAt(0).toUpperCase() + key.slice(1)
      ) : [],
      datasets: [
        {
          label: 'Threats by Severity',
          data: metrics?.threatsBySeverity ? Object.values(metrics.threatsBySeverity) : [],
          backgroundColor: [
            '#ef4444', // critical - red
            '#f97316', // high - orange
            '#eab308', // medium - yellow
            '#22c55e', // low - green
          ],
        },
      ],
    };

    return {
      threatDistributionData,
      severityDistributionData
    };
  }, [metrics]);

  // Get last updated time
  const lastUpdated = useMemo(() => {
    const lastMetricsUpdate = queryClient.getQueryState(['dashboardMetrics'])?.dataUpdatedAt;
    if (lastMetricsUpdate) {
      return formatDistanceToNow(new Date(lastMetricsUpdate), { addSuffix: true });
    }
    return null;
  }, [queryClient]);

  return {
    // Data
    metrics,
    threatActivity,
    recentActivity,
    formattedData,
    lastUpdated,

    // Loading states
    isLoading,
    metricsLoading,
    threatActivityLoading,
    recentActivityLoading,

    // Error states
    hasErrors,
    metricsError,
    threatActivityError,
    recentActivityError,

    // Actions
    refreshAllData,
    forcedRefresh,
    refetchMetrics,
    refetchThreatActivity,
    refetchRecentActivity
  };
};