import React, { useRef, useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import Chart from 'chart.js/auto';
import {
  TrendingUp,
  TrendingDown,
  BarChart3,
  PieChart,
  Activity,
  Calendar,
  RefreshCw,
  Download
} from 'lucide-react';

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

interface NetworkAnalyticsChartsProps {
  data: AnalyticsData;
  isLoading: boolean;
  timeRange: '1h' | '6h' | '24h' | '7d' | '30d';
  onTimeRangeChange: (range: '1h' | '6h' | '24h' | '7d' | '30d') => void;
  onRefresh?: () => void;
}

export const NetworkAnalyticsCharts: React.FC<NetworkAnalyticsChartsProps> = ({
  data,
  isLoading,
  timeRange,
  onTimeRangeChange,
  onRefresh
}) => {
  const trafficChartRef = useRef<HTMLCanvasElement>(null);
  const protocolChartRef = useRef<HTMLCanvasElement>(null);
  const [trafficChart, setTrafficChart] = useState<Chart | null>(null);
  const [protocolChart, setProtocolChart] = useState<Chart | null>(null);

  const formatBytes = (bytes: number): string => {
    if (bytes === 0) return '0 B';
    const k = 1024;
    const sizes = ['B', 'KB', 'MB', 'GB', 'TB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  const formatNumber = (num: number): string => {
    if (num >= 1000000) return (num / 1000000).toFixed(1) + 'M';
    if (num >= 1000) return (num / 1000).toFixed(1) + 'K';
    return num.toString();
  };

  // Initialize traffic chart
  useEffect(() => {
    if (!trafficChartRef.current || isLoading) return;

    // Destroy existing chart
    if (trafficChart) {
      trafficChart.destroy();
    }

    const ctx = trafficChartRef.current.getContext('2d');
    if (!ctx) return;

    const newChart = new Chart(ctx, {
      type: 'line',
      data: data.trafficOverTime,
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            position: 'top',
          },
          tooltip: {
            mode: 'index',
            intersect: false,
            callbacks: {
              label: function(context) {
                return `${context.dataset.label}: ${formatBytes(context.parsed.y)}`;
              }
            }
          }
        },
        scales: {
          x: {
            display: true,
            title: {
              display: true,
              text: 'Time'
            }
          },
          y: {
            display: true,
            title: {
              display: true,
              text: 'Traffic (Bytes)'
            },
            ticks: {
              callback: function(value) {
                return formatBytes(Number(value));
              }
            }
          }
        },
        interaction: {
          mode: 'nearest',
          axis: 'x',
          intersect: false
        }
      }
    });

    setTrafficChart(newChart);

    return () => {
      if (newChart) {
        newChart.destroy();
      }
    };
  }, [data.trafficOverTime, isLoading]);

  // Initialize protocol chart
  useEffect(() => {
    if (!protocolChartRef.current || isLoading) return;

    // Destroy existing chart
    if (protocolChart) {
      protocolChart.destroy();
    }

    const ctx = protocolChartRef.current.getContext('2d');
    if (!ctx) return;

    const newChart = new Chart(ctx, {
      type: 'doughnut',
      data: {
        labels: data.protocolDistribution.labels,
        datasets: [{
          data: data.protocolDistribution.data,
          backgroundColor: data.protocolDistribution.backgroundColor,
          borderWidth: 2,
          borderColor: '#ffffff'
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            position: 'bottom',
          },
          tooltip: {
            callbacks: {
              label: function(context) {
                const total = context.dataset.data.reduce((a: number, b: number) => a + b, 0);
                const percentage = ((context.parsed / total) * 100).toFixed(1);
                return `${context.label}: ${formatNumber(context.parsed)} (${percentage}%)`;
              }
            }
          }
        }
      }
    });

    setProtocolChart(newChart);

    return () => {
      if (newChart) {
        newChart.destroy();
      }
    };
  }, [data.protocolDistribution, isLoading]);

  const timeRangeOptions = [
    { value: '1h', label: '1 Hour' },
    { value: '6h', label: '6 Hours' },
    { value: '24h', label: '24 Hours' },
    { value: '7d', label: '7 Days' },
    { value: '30d', label: '30 Days' }
  ];

  if (isLoading) {
    return (
      <div className="space-y-6">
        {Array.from({ length: 3 }, (_, i) => (
          <div key={i} className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
            <div className="h-64 flex items-center justify-center">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
              <span className="ml-3 text-gray-500">Loading analytics...</span>
            </div>
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header Controls */}
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold text-gray-900">Network Analytics</h3>
        <div className="flex items-center space-x-3">
          <div className="flex items-center space-x-2">
            <Calendar className="w-4 h-4 text-gray-400" />
            <select
              value={timeRange}
              onChange={(e) => onTimeRangeChange(e.target.value as any)}
              className="px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              {timeRangeOptions.map(option => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>
          <button
            onClick={onRefresh}
            className="p-2 text-gray-400 hover:text-gray-600 transition-colors"
            title="Refresh data"
          >
            <RefreshCw className="w-5 h-5" />
          </button>
          <button className="px-3 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors flex items-center space-x-2">
            <Download className="w-4 h-4" />
            <span>Export</span>
          </button>
        </div>
      </div>

      {/* Bandwidth Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-xl shadow-sm border border-gray-100 p-6"
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Current Usage</p>
              <p className="text-2xl font-bold text-gray-900">
                {data.bandwidthStats.current.toFixed(1)} {data.bandwidthStats.unit}
              </p>
            </div>
            <div className="p-3 bg-blue-50 rounded-lg">
              <Activity className="w-6 h-6 text-blue-600" />
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-white rounded-xl shadow-sm border border-gray-100 p-6"
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Peak Usage</p>
              <p className="text-2xl font-bold text-gray-900">
                {data.bandwidthStats.peak.toFixed(1)} {data.bandwidthStats.unit}
              </p>
            </div>
            <div className="p-3 bg-red-50 rounded-lg">
              <TrendingUp className="w-6 h-6 text-red-600" />
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-white rounded-xl shadow-sm border border-gray-100 p-6"
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Average Usage</p>
              <p className="text-2xl font-bold text-gray-900">
                {data.bandwidthStats.average.toFixed(1)} {data.bandwidthStats.unit}
              </p>
            </div>
            <div className="p-3 bg-green-50 rounded-lg">
              <TrendingDown className="w-6 h-6 text-green-600" />
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-white rounded-xl shadow-sm border border-gray-100 p-6"
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Threats Blocked</p>
              <p className="text-2xl font-bold text-gray-900">{data.threatMetrics.blocked}</p>
              <p className="text-sm text-red-600">
                {data.threatMetrics.high} high risk
              </p>
            </div>
            <div className="p-3 bg-yellow-50 rounded-lg">
              <BarChart3 className="w-6 h-6 text-yellow-600" />
            </div>
          </div>
        </motion.div>
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Traffic Over Time */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="lg:col-span-2 bg-white rounded-xl shadow-sm border border-gray-100 p-6"
        >
          <div className="flex items-center justify-between mb-4">
            <h4 className="text-lg font-semibold text-gray-900">Traffic Over Time</h4>
            <BarChart3 className="w-5 h-5 text-gray-400" />
          </div>
          <div className="h-64">
            <canvas ref={trafficChartRef}></canvas>
          </div>
        </motion.div>

        {/* Protocol Distribution */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="bg-white rounded-xl shadow-sm border border-gray-100 p-6"
        >
          <div className="flex items-center justify-between mb-4">
            <h4 className="text-lg font-semibold text-gray-900">Protocol Distribution</h4>
            <PieChart className="w-5 h-5 text-gray-400" />
          </div>
          <div className="h-64">
            <canvas ref={protocolChartRef}></canvas>
          </div>
        </motion.div>
      </div>

      {/* Top Sources and Destinations */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Top Sources */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="bg-white rounded-xl shadow-sm border border-gray-100 p-6"
        >
          <h4 className="text-lg font-semibold text-gray-900 mb-4">Top Traffic Sources</h4>
          <div className="space-y-3">
            {data.topSources.map((source, index) => (
              <div key={source.ip} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <div className="flex items-center space-x-3">
                  <span className="flex items-center justify-center w-6 h-6 bg-blue-100 text-blue-600 rounded-full text-sm font-medium">
                    {index + 1}
                  </span>
                  <div>
                    <p className="font-medium text-gray-900">{source.ip}</p>
                    <p className="text-sm text-gray-500">{source.connections} connections</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-medium text-gray-900">{formatBytes(source.bytes)}</p>
                  <p className="text-sm text-gray-500">{formatNumber(source.packets)} packets</p>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Top Destinations */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
          className="bg-white rounded-xl shadow-sm border border-gray-100 p-6"
        >
          <h4 className="text-lg font-semibold text-gray-900 mb-4">Top Traffic Destinations</h4>
          <div className="space-y-3">
            {data.topDestinations.map((destination, index) => (
              <div key={destination.ip} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <div className="flex items-center space-x-3">
                  <span className="flex items-center justify-center w-6 h-6 bg-green-100 text-green-600 rounded-full text-sm font-medium">
                    {index + 1}
                  </span>
                  <div>
                    <p className="font-medium text-gray-900">{destination.ip}</p>
                    <p className="text-sm text-gray-500">{destination.connections} connections</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-medium text-gray-900">{formatBytes(destination.bytes)}</p>
                  <p className="text-sm text-gray-500">{formatNumber(destination.packets)} packets</p>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
};