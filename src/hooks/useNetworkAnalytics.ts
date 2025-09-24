import { useState } from 'react';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { 
  networkAnalyticsService, 
  NetworkAnalyticsData,
  NetworkNode,
  TrafficFlow
} from '../services/networkAnalyticsService';

interface UseNetworkAnalyticsOptions {
  timeRange?: '1h' | '6h' | '24h' | '7d' | '30d';
  refreshInterval?: number;
  enabled?: boolean;
}

interface AnalyticsData {
  trafficOverTime: {
    labels: string[];
    datasets: {
      label: string;
      data: number[];
      borderColor: string;
      backgroundColor: string;
    }[];
  };
  protocolDistribution: {
    labels: string[];
    data: number[];
    backgroundColor: string[];
  };
  topSources: {
    ip: string;
    bytes: number;
    packets: number;
    connections: number;
  }[];
  topDestinations: {
    ip: string;
    bytes: number;
    packets: number;
    connections: number;
  }[];
  threatMetrics: {
    total: number;
    high: number;
    medium: number;
    low: number;
    blocked: number;
  };
  bandwidthStats: {
    current: number;
    peak: number;
    average: number;
    unit: string;
  };
}

export const useNetworkAnalytics = (options: UseNetworkAnalyticsOptions = {}) => {
  const {
    timeRange = '24h',
    refreshInterval = 30000,
    enabled = true
  } = options;

  const queryClient = useQueryClient();
  const [selectedTimeRange, setSelectedTimeRange] = useState(timeRange);

  // Fetch network analytics data
  const {
    data: analyticsData,
    isLoading: isAnalyticsLoading,
    error: analyticsError,
    refetch: refetchAnalytics
  } = useQuery<NetworkAnalyticsData>({
    queryKey: ['networkAnalytics', selectedTimeRange],
    queryFn: () => networkAnalyticsService.getAnalytics(selectedTimeRange),
    enabled,
    refetchInterval: refreshInterval,
    staleTime: 25000, // Consider data stale after 25 seconds
  });

  // Fetch network topology
  const {
    data: topologyData,
    isLoading: isTopologyLoading,
    error: topologyError,
    refetch: refetchTopology
  } = useQuery<NetworkNode[]>({
    queryKey: ['networkTopology'],
    queryFn: () => networkAnalyticsService.getTopology(),
    enabled,
    refetchInterval: refreshInterval * 2, // Less frequent updates for topology
    staleTime: 50000,
  });

  // Fetch traffic flows
  const {
    data: trafficFlows,
    isLoading: isTrafficLoading,
    error: trafficError,
    refetch: refetchTraffic
  } = useQuery<TrafficFlow[]>({
    queryKey: ['trafficFlows', selectedTimeRange],
    queryFn: () => networkAnalyticsService.getTrafficFlows(selectedTimeRange),
    enabled,
    refetchInterval: refreshInterval / 2, // More frequent updates for traffic
    staleTime: 10000,
  });

  // Transform analytics data for charts
  const transformedAnalytics: AnalyticsData | undefined = analyticsData ? {
    trafficOverTime: {
      labels: analyticsData.trafficOverTime.labels,
      datasets: [
        {
          label: 'Inbound Traffic',
          data: analyticsData.trafficOverTime.inbound,
          borderColor: '#3B82F6',
          backgroundColor: 'rgba(59, 130, 246, 0.1)',
        },
        {
          label: 'Outbound Traffic',
          data: analyticsData.trafficOverTime.outbound,
          borderColor: '#EF4444',
          backgroundColor: 'rgba(239, 68, 68, 0.1)',
        }
      ]
    },
    protocolDistribution: {
      labels: analyticsData.protocolDistribution.map((p: any) => p.protocol),
      data: analyticsData.protocolDistribution.map((p: any) => p.count),
      backgroundColor: [
        '#3B82F6', // Blue for HTTPS
        '#10B981', // Green for HTTP
        '#8B5CF6', // Purple for TCP
        '#F59E0B', // Orange for UDP
        '#EF4444', // Red for ICMP
        '#6B7280', // Gray for others
      ]
    },
    topSources: analyticsData.topSources.slice(0, 5),
    topDestinations: analyticsData.topDestinations.slice(0, 5),
    threatMetrics: analyticsData.threatMetrics,
    bandwidthStats: analyticsData.bandwidthStats
  } : undefined;

  // Methods
  const refreshAll = () => {
    refetchAnalytics();
    refetchTopology();
    refetchTraffic();
  };

  const changeTimeRange = (newRange: '1h' | '6h' | '24h' | '7d' | '30d') => {
    setSelectedTimeRange(newRange);
    // Invalidate queries that depend on time range
    queryClient.invalidateQueries({ queryKey: ['networkAnalytics'] });
    queryClient.invalidateQueries({ queryKey: ['trafficFlows'] });
  };

  const blockTrafficFlow = async (flowId: string) => {
    try {
      await networkAnalyticsService.blockFlow(flowId);
      // Refresh traffic flows to show updated blocked status
      refetchTraffic();
      return true;
    } catch (error) {
      console.error('Failed to block traffic flow:', error);
      return false;
    }
  };

  // Computed stats
  const stats = analyticsData ? {
    totalNodes: topologyData?.length || 0,
    onlineNodes: topologyData?.filter(node => node.status === 'online').length || 0,
    totalFlows: trafficFlows?.length || 0,
    blockedFlows: trafficFlows?.filter(flow => flow.blocked).length || 0,
    highThreatFlows: trafficFlows?.filter(flow => flow.threatLevel === 'high').length || 0,
    totalBytes: trafficFlows?.reduce((sum, flow) => sum + flow.bytesIn + flow.bytesOut, 0) || 0,
  } : undefined;

  return {
    // Data
    analytics: transformedAnalytics,
    topology: topologyData || [],
    trafficFlows: trafficFlows || [],
    stats,
    
    // Loading states
    isLoading: isAnalyticsLoading || isTopologyLoading || isTrafficLoading,
    isAnalyticsLoading,
    isTopologyLoading,
    isTrafficLoading,
    
    // Errors
    error: analyticsError || topologyError || trafficError,
    analyticsError,
    topologyError,
    trafficError,
    
    // State
    timeRange: selectedTimeRange,
    
    // Actions
    refreshAll,
    refetchAnalytics,
    refetchTopology,
    refetchTraffic,
    changeTimeRange,
    blockTrafficFlow,
  };
};

export type { NetworkNode, TrafficFlow, AnalyticsData };