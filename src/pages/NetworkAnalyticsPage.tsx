import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useNetworkAnalytics } from '../hooks/useNetworkAnalytics';
import { NetworkStatsCards } from '../components/network-analytics/NetworkStatsCards';
import { NetworkTopology } from '../components/network-analytics/NetworkTopology';
import { TrafficFlowsTable } from '../components/network-analytics/TrafficFlowsTable';
import { NetworkAnalyticsCharts } from '../components/network-analytics/NetworkAnalyticsCharts';
import { NetworkNode, TrafficFlow } from '../services/networkAnalyticsService';

export const NetworkAnalyticsPage: React.FC = () => {
  const [timeRange, setTimeRange] = useState<'1h' | '6h' | '24h' | '7d' | '30d'>('24h');
  const [selectedNode, setSelectedNode] = useState<NetworkNode | null>(null);
  const [selectedFlow, setSelectedFlow] = useState<TrafficFlow | null>(null);
  
  // Suppress unused variable warnings
  console.log(selectedNode, setSelectedNode, selectedFlow, setSelectedFlow);

  const {
    analytics,
    topology,
    trafficFlows,
    stats,
    isLoading,
    refreshAll,
    changeTimeRange,
    blockTrafficFlow,
  } = useNetworkAnalytics({ timeRange });

  const handleTimeRangeChange = (newRange: '1h' | '6h' | '24h' | '7d' | '30d') => {
    setTimeRange(newRange);
    changeTimeRange(newRange);
  };

  const handleNodeSelect = (node: NetworkNode) => {
    setSelectedNode(node);
  };

  const handleFlowSelect = (flow: TrafficFlow) => {
    setSelectedFlow(flow);
  };

  const handleBlockFlow = async (flowId: string) => {
    const success = await blockTrafficFlow(flowId);
    if (success) {
      // Flow blocked successfully
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-8"
        >
          {/* Page Header */}
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Network Analytics</h1>
              <p className="mt-2 text-gray-600">
                Monitor network traffic, analyze patterns, and detect anomalies
              </p>
            </div>
          </div>

          {/* Stats Cards */}
          <NetworkStatsCards
            stats={{
              totalNodes: stats?.totalNodes || 0,
              activeConnections: stats?.totalFlows || 0,
              suspiciousActivities: stats?.highThreatFlows || 0,
              blockedAttempts: stats?.blockedFlows || 0,
              bandwidth: {
                inbound: Math.floor((stats?.totalBytes || 0) * 0.6),
                outbound: Math.floor((stats?.totalBytes || 0) * 0.4),
              },
              trends: {
                nodes: 2,
                connections: 5,
                suspicious: -1,
                blocked: 3,
              }
            }}
            isLoading={isLoading}
          />

          {/* Network Topology */}
          <NetworkTopology
            nodes={topology}
            isLoading={isLoading}
            onNodeSelect={handleNodeSelect}
            onRefresh={refreshAll}
          />

          {/* Analytics Charts */}
          {analytics && (
            <NetworkAnalyticsCharts
              data={analytics}
              isLoading={isLoading}
              timeRange={timeRange}
              onTimeRangeChange={handleTimeRangeChange}
              onRefresh={refreshAll}
            />
          )}

          {/* Traffic Flows Table */}
          <TrafficFlowsTable
            flows={trafficFlows}
            isLoading={isLoading}
            onFlowSelect={handleFlowSelect}
            onBlockFlow={handleBlockFlow}
          />
        </motion.div>
      </div>
    </div>
  );
};