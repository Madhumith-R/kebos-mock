import React from 'react';
import { motion } from 'framer-motion';
import { RefreshCw, Settings, Download, Filter } from 'lucide-react';

interface DashboardHeaderProps {
  onRefresh?: () => void;
  isRefreshing?: boolean;
  lastUpdated?: string;
}

export const DashboardHeader: React.FC<DashboardHeaderProps> = ({
  onRefresh,
  isRefreshing = false,
  lastUpdated
}) => {
  return (
    <motion.div 
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8"
    >
      <div className="mb-4 sm:mb-0">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">
          Cyber Threat Platform Dashboard
        </h1>
        <p className="text-gray-600 flex items-center space-x-2">
          <span>Real-time threat intelligence and security posture</span>
          {lastUpdated && (
            <>
              <span className="text-gray-400">•</span>
              <span className="text-sm">Last updated {lastUpdated}</span>
            </>
          )}
        </p>
      </div>
      
      <div className="flex items-center space-x-3">
        <button
          onClick={onRefresh}
          disabled={isRefreshing}
          className="inline-flex items-center px-3 py-2 border border-gray-300 shadow-sm text-sm leading-4 font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200"
        >
          <RefreshCw className={`w-4 h-4 mr-2 ${isRefreshing ? 'animate-spin' : ''}`} />
          Refresh
        </button>
        
        <button className="inline-flex items-center px-3 py-2 border border-gray-300 shadow-sm text-sm leading-4 font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-all duration-200">
          <Filter className="w-4 h-4 mr-2" />
          Filter
        </button>
        
        <button className="inline-flex items-center px-3 py-2 border border-gray-300 shadow-sm text-sm leading-4 font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-all duration-200">
          <Download className="w-4 h-4 mr-2" />
          Export
        </button>
        
        <button className="inline-flex items-center px-3 py-2 border border-transparent text-sm leading-4 font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-all duration-200">
          <Settings className="w-4 h-4 mr-2" />
          Settings
        </button>
      </div>
    </motion.div>
  );
};