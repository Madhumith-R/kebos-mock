import React from 'react';
import { motion } from 'framer-motion';
import { 
  FileText, 
  Clock, 
  CheckCircle, 
  AlertTriangle, 
  Calendar,
  TrendingUp,
  Download
} from 'lucide-react';

interface ReportsStats {
  totalReports: number;
  completedReports: number;
  scheduledReports: number;
  failedReports: number;
  avgGenerationTime: number;
  reportsThisMonth: number;
  trends?: {
    reports: number;
    completed: number;
    scheduled: number;
    failed: number;
  };
}

interface ReportsStatsCardsProps {
  stats: ReportsStats;
  isLoading: boolean;
}

export const ReportsStatsCards: React.FC<ReportsStatsCardsProps> = ({
  stats,
  isLoading
}) => {
  const formatTime = (seconds: number): string => {
    if (seconds < 60) return `${seconds.toFixed(1)}s`;
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    return `${minutes}m ${remainingSeconds.toFixed(0)}s`;
  };

  const getTrendColor = (trend: number): string => {
    if (trend > 0) return 'text-green-600';
    if (trend < 0) return 'text-red-600';
    return 'text-gray-600';
  };

  const getTrendIcon = (trend: number) => {
    if (trend > 0) return <TrendingUp className="w-3 h-3" />;
    if (trend < 0) return <TrendingUp className="w-3 h-3 transform rotate-180" />;
    return null;
  };

  if (isLoading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 xl:grid-cols-7 gap-6">
        {Array.from({ length: 7 }, (_, i) => (
          <div key={i} className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
            <div className="animate-pulse">
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 bg-gray-200 rounded-lg"></div>
                <div className="flex-1">
                  <div className="h-4 bg-gray-200 rounded mb-2"></div>
                  <div className="h-6 bg-gray-200 rounded"></div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 xl:grid-cols-7 gap-6">
      {/* Total Reports */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 hover:shadow-lg transition-shadow"
      >
        <div className="flex items-center space-x-3">
          <div className="p-3 bg-blue-50 rounded-lg">
            <FileText className="w-6 h-6 text-blue-600" />
          </div>
          <div className="flex-1">
            <p className="text-sm font-medium text-gray-600">Total Reports</p>
            <p className="text-2xl font-bold text-gray-900">{stats.totalReports}</p>
            {stats.trends && (
              <div className={`flex items-center mt-1 ${getTrendColor(stats.trends.reports)}`}>
                {getTrendIcon(stats.trends.reports)}
                <span className="text-xs ml-1">
                  {stats.trends.reports > 0 ? '+' : ''}{stats.trends.reports}
                </span>
              </div>
            )}
          </div>
        </div>
      </motion.div>

      {/* Completed Reports */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 hover:shadow-lg transition-shadow"
      >
        <div className="flex items-center space-x-3">
          <div className="p-3 bg-green-50 rounded-lg">
            <CheckCircle className="w-6 h-6 text-green-600" />
          </div>
          <div className="flex-1">
            <p className="text-sm font-medium text-gray-600">Completed</p>
            <p className="text-2xl font-bold text-gray-900">{stats.completedReports}</p>
            <p className="text-xs text-gray-500 mt-1">
              {stats.totalReports > 0 
                ? `${Math.round((stats.completedReports / stats.totalReports) * 100)}%` 
                : '0%'} success rate
            </p>
          </div>
        </div>
      </motion.div>

      {/* Scheduled Reports */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 hover:shadow-lg transition-shadow"
      >
        <div className="flex items-center space-x-3">
          <div className="p-3 bg-purple-50 rounded-lg">
            <Calendar className="w-6 h-6 text-purple-600" />
          </div>
          <div className="flex-1">
            <p className="text-sm font-medium text-gray-600">Scheduled</p>
            <p className="text-2xl font-bold text-gray-900">{stats.scheduledReports}</p>
            {stats.trends && (
              <div className={`flex items-center mt-1 ${getTrendColor(stats.trends.scheduled)}`}>
                {getTrendIcon(stats.trends.scheduled)}
                <span className="text-xs ml-1">
                  {stats.trends.scheduled > 0 ? '+' : ''}{stats.trends.scheduled}
                </span>
              </div>
            )}
          </div>
        </div>
      </motion.div>

      {/* Failed Reports */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 hover:shadow-lg transition-shadow"
      >
        <div className="flex items-center space-x-3">
          <div className="p-3 bg-red-50 rounded-lg">
            <AlertTriangle className="w-6 h-6 text-red-600" />
          </div>
          <div className="flex-1">
            <p className="text-sm font-medium text-gray-600">Failed</p>
            <p className="text-2xl font-bold text-gray-900">{stats.failedReports}</p>
            <p className="text-xs text-gray-500 mt-1">
              {stats.totalReports > 0 
                ? `${Math.round((stats.failedReports / stats.totalReports) * 100)}%` 
                : '0%'} failure rate
            </p>
          </div>
        </div>
      </motion.div>

      {/* Average Generation Time */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 hover:shadow-lg transition-shadow"
      >
        <div className="flex items-center space-x-3">
          <div className="p-3 bg-yellow-50 rounded-lg">
            <Clock className="w-6 h-6 text-yellow-600" />
          </div>
          <div className="flex-1">
            <p className="text-sm font-medium text-gray-600">Avg Time</p>
            <p className="text-2xl font-bold text-gray-900">{formatTime(stats.avgGenerationTime)}</p>
            <p className="text-xs text-gray-500 mt-1">Generation time</p>
          </div>
        </div>
      </motion.div>

      {/* Reports This Month */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
        className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 hover:shadow-lg transition-shadow"
      >
        <div className="flex items-center space-x-3">
          <div className="p-3 bg-indigo-50 rounded-lg">
            <Download className="w-6 h-6 text-indigo-600" />
          </div>
          <div className="flex-1">
            <p className="text-sm font-medium text-gray-600">This Month</p>
            <p className="text-2xl font-bold text-gray-900">{stats.reportsThisMonth}</p>
            <p className="text-xs text-gray-500 mt-1">Generated reports</p>
          </div>
        </div>
      </motion.div>

      {/* Success Rate */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.7 }}
        className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 hover:shadow-lg transition-shadow"
      >
        <div className="flex items-center space-x-3">
          <div className="p-3 bg-emerald-50 rounded-lg">
            <TrendingUp className="w-6 h-6 text-emerald-600" />
          </div>
          <div className="flex-1">
            <p className="text-sm font-medium text-gray-600">Success Rate</p>
            <p className="text-2xl font-bold text-gray-900">
              {stats.totalReports > 0 
                ? `${Math.round(((stats.totalReports - stats.failedReports) / stats.totalReports) * 100)}%`
                : '100%'}
            </p>
            <p className="text-xs text-green-600 mt-1">
              {stats.completedReports} of {stats.totalReports} successful
            </p>
          </div>
        </div>
      </motion.div>
    </div>
  );
};