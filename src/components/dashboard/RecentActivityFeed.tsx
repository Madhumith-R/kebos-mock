import React from 'react';
import { motion } from 'framer-motion';
import { formatDistanceToNow } from 'date-fns';
import { RecentActivity } from '@/services/dashboardService';
import { ThreatSeverity } from '@/types';
import { 
  AlertTriangle, 
  Shield, 
  Activity, 
  CheckCircle, 
  Clock,
  ArrowRight 
} from 'lucide-react';

interface RecentActivityFeedProps {
  activities: RecentActivity[];
  isLoading: boolean;
  error?: string;
}

export const RecentActivityFeed: React.FC<RecentActivityFeedProps> = ({
  activities,
  isLoading,
  error
}) => {
  const getActivityIcon = (activity: RecentActivity) => {
    switch (activity.type) {
      case 'threat':
        return <AlertTriangle className="w-4 h-4" />;
      case 'simulation':
        return <Shield className="w-4 h-4" />;
      case 'job':
        return <Activity className="w-4 h-4" />;
      case 'audit':
        return <CheckCircle className="w-4 h-4" />;
      default:
        return <Clock className="w-4 h-4" />;
    }
  };

  const getActivityColor = (activity: RecentActivity) => {
    if (activity.type === 'threat') {
      switch (activity.severity) {
        case ThreatSeverity.CRITICAL:
          return {
            dot: 'bg-red-500 animate-pulse',
            icon: 'text-red-600',
            iconBg: 'bg-red-100',
            border: 'border-red-200'
          };
        case ThreatSeverity.HIGH:
          return {
            dot: 'bg-orange-500',
            icon: 'text-orange-600',
            iconBg: 'bg-orange-100',
            border: 'border-orange-200'
          };
        case ThreatSeverity.MEDIUM:
          return {
            dot: 'bg-yellow-500',
            icon: 'text-yellow-600',
            iconBg: 'bg-yellow-100',
            border: 'border-yellow-200'
          };
        default:
          return {
            dot: 'bg-green-500',
            icon: 'text-green-600',
            iconBg: 'bg-green-100',
            border: 'border-green-200'
          };
      }
    }

    switch (activity.type) {
      case 'simulation':
        return {
          dot: 'bg-blue-500',
          icon: 'text-blue-600',
          iconBg: 'bg-blue-100',
          border: 'border-blue-200'
        };
      case 'job':
        return {
          dot: 'bg-purple-500',
          icon: 'text-purple-600',
          iconBg: 'bg-purple-100',
          border: 'border-purple-200'
        };
      case 'audit':
        return {
          dot: 'bg-green-500',
          icon: 'text-green-600',
          iconBg: 'bg-green-100',
          border: 'border-green-200'
        };
      default:
        return {
          dot: 'bg-gray-500',
          icon: 'text-gray-600',
          iconBg: 'bg-gray-100',
          border: 'border-gray-200'
        };
    }
  };

  const formatTimeAgo = (timestamp: string) => {
    try {
      return formatDistanceToNow(new Date(timestamp), { addSuffix: true });
    } catch (error) {
      return 'Unknown time';
    }
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.1 }}
      className="bg-white rounded-xl shadow-sm border border-gray-100 p-6"
    >
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-gray-800">Recent Activity</h3>
        <div className="flex items-center space-x-2">
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
            Live
          </span>
          <button className="text-blue-600 hover:text-blue-800 text-sm font-medium flex items-center space-x-1">
            <span>View All</span>
            <ArrowRight className="w-3 h-3" />
          </button>
        </div>
      </div>

      <div className="space-y-1 max-h-96 overflow-y-auto">
        {isLoading ? (
          <div className="space-y-3">
            {[...Array(5)].map((_, i) => (
              <div key={i} className="flex items-center space-x-3 p-3">
                <div className="animate-pulse bg-gray-200 rounded-full h-8 w-8"></div>
                <div className="flex-1 space-y-2">
                  <div className="animate-pulse bg-gray-200 rounded h-4 w-3/4"></div>
                  <div className="animate-pulse bg-gray-200 rounded h-3 w-1/2"></div>
                </div>
              </div>
            ))}
          </div>
        ) : error ? (
          <div className="h-32 flex items-center justify-center">
            <div className="text-center">
              <div className="text-red-500 mb-2">⚠️</div>
              <p className="text-red-600 font-medium">Failed to load activity</p>
              <p className="text-sm text-gray-500 mt-1">{error}</p>
            </div>
          </div>
        ) : activities && activities.length > 0 ? (
          activities.map((activity, index) => {
            const colors = getActivityColor(activity);
            return (
              <motion.div 
                key={activity.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.3, delay: index * 0.05 }}
                className={`flex items-center space-x-3 p-3 rounded-lg border ${colors.border} hover:bg-gray-50 transition-all duration-200 cursor-pointer group`}
              >
                <div className="flex items-center space-x-3 flex-1">
                  <div className={`w-8 h-8 ${colors.iconBg} rounded-full flex items-center justify-center`}>
                    <span className={colors.icon}>
                      {getActivityIcon(activity)}
                    </span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-gray-900 truncate group-hover:text-blue-600 transition-colors">
                      {activity.message}
                    </p>
                    <div className="flex items-center space-x-2 mt-1">
                      <span className={`w-2 h-2 rounded-full ${colors.dot}`}></span>
                      <span className="text-xs text-gray-500">
                        {formatTimeAgo(activity.timestamp)}
                      </span>
                      {activity.severity && (
                        <span className={`inline-flex items-center px-1.5 py-0.5 rounded-full text-xs font-medium ${
                          activity.severity === ThreatSeverity.CRITICAL 
                            ? 'bg-red-100 text-red-800'
                            : activity.severity === ThreatSeverity.HIGH 
                              ? 'bg-orange-100 text-orange-800'
                              : activity.severity === ThreatSeverity.MEDIUM
                                ? 'bg-yellow-100 text-yellow-800'
                                : 'bg-green-100 text-green-800'
                        }`}>
                          {activity.severity}
                        </span>
                      )}
                    </div>
                  </div>
                </div>
                <ArrowRight className="w-4 h-4 text-gray-400 opacity-0 group-hover:opacity-100 transition-opacity" />
              </motion.div>
            );
          })
        ) : (
          <div className="h-32 flex items-center justify-center">
            <div className="text-center">
              <div className="text-gray-400 mb-2">📋</div>
              <p className="text-gray-500">No recent activity</p>
              <p className="text-sm text-gray-400 mt-1">Activity will appear here as events occur</p>
            </div>
          </div>
        )}
      </div>
    </motion.div>
  );
};