import React from 'react';
import { motion } from 'framer-motion';
import { 
  Wifi, 
  Activity, 
  AlertTriangle, 
  Shield, 
  ArrowUp, 
  ArrowDown,
  TrendingUp,
  TrendingDown
} from 'lucide-react';

interface NetworkStats {
  totalNodes: number;
  activeConnections: number;
  suspiciousActivities: number;
  blockedAttempts: number;
  bandwidth: {
    inbound: number;
    outbound: number;
  };
  trends?: {
    nodes: number;
    connections: number;
    suspicious: number;
    blocked: number;
  };
}

interface NetworkStatsCardsProps {
  stats: NetworkStats;
  isLoading: boolean;
}

export const NetworkStatsCards: React.FC<NetworkStatsCardsProps> = ({
  stats,
  isLoading
}) => {
  const formatBandwidth = (value: number) => {
    if (value >= 1000) {
      return `${(value / 1000).toFixed(1)} GB/s`;
    }
    return `${value.toFixed(1)} MB/s`;
  };

  const getTrendIcon = (trend: number) => {
    if (trend > 0) return <TrendingUp className="w-3 h-3 text-green-600" />;
    if (trend < 0) return <TrendingDown className="w-3 h-3 text-red-600" />;
    return null;
  };

  const getTrendColor = (trend: number) => {
    if (trend > 0) return 'text-green-600';
    if (trend < 0) return 'text-red-600';
    return 'text-gray-600';
  };

  const cards = [
    {
      title: 'Network Nodes',
      value: stats.totalNodes,
      icon: Wifi,
      iconColor: 'text-blue-600',
      iconBg: 'bg-blue-100',
      trend: stats.trends?.nodes,
      description: 'Active devices'
    },
    {
      title: 'Active Connections',
      value: stats.activeConnections,
      icon: Activity,
      iconColor: 'text-green-600',
      iconBg: 'bg-green-100',
      trend: stats.trends?.connections,
      description: 'Current sessions'
    },
    {
      title: 'Suspicious Activities',
      value: stats.suspiciousActivities,
      icon: AlertTriangle,
      iconColor: 'text-yellow-600',
      iconBg: 'bg-yellow-100',
      trend: stats.trends?.suspicious,
      description: 'Anomalies detected'
    },
    {
      title: 'Blocked Attempts',
      value: stats.blockedAttempts,
      icon: Shield,
      iconColor: 'text-red-600',
      iconBg: 'bg-red-100',
      trend: stats.trends?.blocked,
      description: 'Security blocks'
    }
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6 mb-8">
      {/* Network Stats Cards */}
      {cards.map((card, index) => (
        <motion.div
          key={card.title}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: index * 0.1 }}
          className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 hover:shadow-md transition-all duration-300"
        >
          <div className="flex items-center justify-between mb-4">
            <div className={`w-12 h-12 ${card.iconBg} rounded-lg flex items-center justify-center`}>
              <card.icon className={`w-6 h-6 ${card.iconColor}`} />
            </div>
            {card.trend !== undefined && (
              <div className="flex items-center space-x-1">
                {getTrendIcon(card.trend)}
                <span className={`text-xs font-medium ${getTrendColor(card.trend)}`}>
                  {card.trend > 0 ? '+' : ''}{card.trend}%
                </span>
              </div>
            )}
          </div>
          <div className="text-center">
            <p className="text-2xl font-bold text-gray-900 mb-1">
              {isLoading ? (
                <span className="animate-pulse bg-gray-200 rounded h-8 w-16 inline-block"></span>
              ) : (
                card.value
              )}
            </p>
            <p className="text-sm font-medium text-gray-600 mb-1">{card.title}</p>
            <p className="text-xs text-gray-500">{card.description}</p>
          </div>
        </motion.div>
      ))}

      {/* Bandwidth Card */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3, delay: 0.4 }}
        className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 hover:shadow-md transition-all duration-300"
      >
        <div className="flex items-center justify-between mb-4">
          <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
            <Activity className="w-6 h-6 text-purple-600" />
          </div>
          <div className="text-right">
            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-purple-100 text-purple-800">
              Live
            </span>
          </div>
        </div>
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <ArrowDown className="w-4 h-4 text-green-600" />
              <span className="text-sm text-gray-600">Inbound</span>
            </div>
            <span className="text-sm font-bold text-green-600">
              {isLoading ? '...' : formatBandwidth(stats.bandwidth.inbound)}
            </span>
          </div>
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <ArrowUp className="w-4 h-4 text-blue-600" />
              <span className="text-sm text-gray-600">Outbound</span>
            </div>
            <span className="text-sm font-bold text-blue-600">
              {isLoading ? '...' : formatBandwidth(stats.bandwidth.outbound)}
            </span>
          </div>
        </div>
        <div className="mt-3 pt-3 border-t border-gray-100">
          <p className="text-xs text-center text-gray-500">Bandwidth Usage</p>
        </div>
      </motion.div>
    </div>
  );
};