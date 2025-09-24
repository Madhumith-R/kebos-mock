import React from 'react';
import { motion } from 'framer-motion';
import { Bar } from 'react-chartjs-2';

interface SeverityDistributionData {
  labels: string[];
  datasets: Array<{
    label: string;
    data: number[];
    backgroundColor: string[];
  }>;
}

interface SeverityDistributionChartProps {
  data: SeverityDistributionData;
  isLoading: boolean;
  error?: string;
}

export const SeverityDistributionChart: React.FC<SeverityDistributionChartProps> = ({
  data,
  isLoading,
  error
}) => {
  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: false,
      },
      tooltip: {
        backgroundColor: 'rgba(0, 0, 0, 0.8)',
        titleColor: '#fff',
        bodyColor: '#fff',
        borderColor: '#374151',
        borderWidth: 1,
        cornerRadius: 8,
        padding: 12,
        callbacks: {
          title: function(context: any) {
            return `${context[0].label} Severity`;
          },
          label: function(context: any) {
            const total = context.dataset.data.reduce((sum: number, val: number) => sum + val, 0);
            const percentage = total > 0 ? ((context.parsed.y / total) * 100).toFixed(1) : '0.0';
            return `Count: ${context.parsed.y} (${percentage}%)`;
          }
        }
      },
    },
    scales: {
      y: {
        beginAtZero: true,
        title: {
          display: true,
          text: 'Number of Threats',
          font: {
            size: 12,
            weight: 'bold' as const
          }
        },
        grid: {
          color: 'rgba(156, 163, 175, 0.2)',
        },
        ticks: {
          font: {
            size: 11
          },
          stepSize: 1
        }
      },
      x: {
        title: {
          display: true,
          text: 'Severity Level',
          font: {
            size: 12,
            weight: 'bold' as const
          }
        },
        grid: {
          display: false,
        },
        ticks: {
          font: {
            size: 11,
            weight: 'bold' as const
          }
        }
      }
    },
    animation: {
      duration: 1000,
      easing: 'easeInOutQuart' as const
    }
  };

  const hasData = data.datasets[0]?.data.some(value => value > 0);

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="bg-white rounded-xl shadow-sm border border-gray-100 p-6"
    >
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-gray-800">Threats by Severity</h3>
        <div className="flex items-center space-x-2">
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-orange-100 text-orange-800">
            Active
          </span>
        </div>
      </div>
      
      <div className="h-80">
        {isLoading ? (
          <div className="h-full flex items-center justify-center">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-orange-600"></div>
            <span className="ml-3 text-gray-500">Loading severity data...</span>
          </div>
        ) : error ? (
          <div className="h-full flex items-center justify-center">
            <div className="text-center">
              <div className="text-red-500 mb-2">⚠️</div>
              <p className="text-red-600 font-medium">Failed to load data</p>
              <p className="text-sm text-gray-500 mt-1">{error}</p>
            </div>
          </div>
        ) : hasData ? (
          <Bar data={data} options={chartOptions} />
        ) : (
          <div className="h-full flex items-center justify-center">
            <div className="text-center">
              <div className="text-gray-400 mb-2">📊</div>
              <p className="text-gray-500">No severity data available</p>
              <p className="text-sm text-gray-400 mt-1">Chart will update as threats are classified</p>
            </div>
          </div>
        )}
      </div>
      
      {hasData && (
        <div className="mt-4 grid grid-cols-4 gap-2">
          {data.labels.map((label, index) => {
            const value = data.datasets[0]?.data[index] || 0;
            const color = data.datasets[0]?.backgroundColor[index] || '#gray';
            return (
              <div key={label} className="text-center">
                <div 
                  className="w-3 h-3 rounded-full mx-auto mb-1"
                  style={{ backgroundColor: color }}
                ></div>
                <div className="text-xs font-medium text-gray-700">{label}</div>
                <div className="text-lg font-bold text-gray-900">{value}</div>
              </div>
            );
          })}
        </div>
      )}
    </motion.div>
  );
};