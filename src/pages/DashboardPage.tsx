
import { useMemo } from 'react';
import { Chart as ChartJS, CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend, ArcElement, BarElement } from 'chart.js';
import { AlertTriangle, Activity, Shield, Users } from 'lucide-react';

// Import custom components
import {
  MetricCard,
  ThreatActivityChart,
  ThreatDistributionChart,
  RecentActivityFeed,
  SeverityDistributionChart,
  DashboardHeader
} from '@/components/dashboard';

// Import custom hooks
import { useDashboardData } from '@/hooks/useDashboardData';
import { useKeyboardShortcuts, useAutoRefresh } from '@/hooks/useAccessibility';

// Register ChartJS components
ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend, ArcElement, BarElement);

export function DashboardPage() {
  // Use our custom hook for all dashboard data
  const {
    metrics,
    threatActivity,
    recentActivity,
    formattedData,
    lastUpdated,
    isLoading,
    metricsLoading,
    threatActivityLoading,
    recentActivityLoading,
    hasErrors,
    metricsError,
    threatActivityError,
    recentActivityError,
    refreshAllData,
    forcedRefresh
  } = useDashboardData();

  // Setup keyboard shortcuts for accessibility
  useKeyboardShortcuts({
    onRefresh: forcedRefresh,
    onFilter: () => console.log('Filter shortcut triggered'),
    onExport: () => console.log('Export shortcut triggered'),
    onSettings: () => console.log('Settings shortcut triggered')
  });

  // Auto-refresh dashboard data
  useAutoRefresh(refreshAllData, 60000, true);

  // Memoized metric cards data to prevent unnecessary re-renders
  const metricCardsData = useMemo(() => [
    {
      title: 'Active Threats',
      value: metricsLoading ? '...' : (metrics?.activeThreats || 0),
      change: '+5% from last week',
      changeType: 'negative' as const,
      icon: AlertTriangle,
      iconColor: 'text-red-600',
      iconBgColor: 'bg-red-100',
    },
    {
      title: 'Active Jobs',
      value: metricsLoading ? '...' : (metrics?.activeJobs || 0),
      change: '3 high priority',
      changeType: 'neutral' as const,
      icon: Activity,
      iconColor: 'text-yellow-600',
      iconBgColor: 'bg-yellow-100',
    },
    {
      title: 'Security Score',
      value: metricsLoading ? '...' : '8.5/10',
      change: '+0.2 this month',
      changeType: 'positive' as const,
      icon: Shield,
      iconColor: 'text-green-600',
      iconBgColor: 'bg-green-100',
    },
    {
      title: 'Active Users',
      value: metricsLoading ? '...' : '247',
      change: '+12 new today',
      changeType: 'positive' as const,
      icon: Users,
      iconColor: 'text-blue-600',
      iconBgColor: 'bg-blue-100',
    }
  ], [metrics, metricsLoading]);

  return (
    <main 
      className="min-h-screen bg-gray-50 p-6" 
      data-main-content
      role="main"
      aria-label="Cyber Threat Platform Dashboard"
    >
      <div className="max-w-7xl mx-auto">
        {/* Skip to content link for screen readers */}
        <a 
          href="#main-content" 
          className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 bg-blue-600 text-white px-4 py-2 rounded-md z-50"
        >
          Skip to main content
        </a>

        {/* Dashboard Header */}
        <header>
          <DashboardHeader
            onRefresh={forcedRefresh}
            isRefreshing={isLoading}
            lastUpdated={lastUpdated || undefined}
          />
        </header>

        {/* Main Dashboard Content */}
        <div id="main-content">
          {/* Key Metrics Grid */}
          <section aria-labelledby="metrics-heading" className="mb-8">
            <h2 id="metrics-heading" className="sr-only">Key Security Metrics</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {metricCardsData.map((metric, index) => (
                <MetricCard
                  key={metric.title}
                  {...metric}
                  isLoading={metricsLoading}
                  index={index}
                />
              ))}
            </div>
          </section>

          {/* Main Charts Section */}
          <section aria-labelledby="charts-heading" className="mb-8">
            <h2 id="charts-heading" className="sr-only">Threat Analysis Charts</h2>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Threat Activity Chart - Takes 2 columns */}
              <div className="lg:col-span-2">
                <ThreatActivityChart
                  data={threatActivity || null}
                  isLoading={threatActivityLoading}
                  error={threatActivityError?.message}
                />
              </div>

              {/* Threat Distribution Chart */}
              <div className="lg:col-span-1">
                <ThreatDistributionChart
                  data={formattedData.threatDistributionData}
                  isLoading={metricsLoading}
                  error={metricsError?.message}
                />
              </div>
            </div>
          </section>

          {/* Bottom Section */}
          <section aria-labelledby="details-heading">
            <h2 id="details-heading" className="sr-only">Detailed Analysis and Activity</h2>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Severity Distribution Chart */}
              <div className="lg:col-span-1">
                <SeverityDistributionChart
                  data={formattedData.severityDistributionData}
                  isLoading={metricsLoading}
                  error={metricsError?.message}
                />
              </div>

              {/* Recent Activity Feed - Takes 2 columns */}
              <div className="lg:col-span-2">
                <RecentActivityFeed
                  activities={recentActivity || []}
                  isLoading={recentActivityLoading}
                  error={recentActivityError?.message}
                />
              </div>
            </div>
          </section>
        </div>

        {/* Error Banner */}
        {hasErrors && (
          <div 
            className="mt-6 bg-red-50 border border-red-200 rounded-lg p-4" 
            role="alert"
            aria-live="polite"
          >
            <div className="flex items-center">
              <AlertTriangle className="w-5 h-5 text-red-600 mr-3" aria-hidden="true" />
              <div>
                <h3 className="text-sm font-medium text-red-800">
                  Some data could not be loaded
                </h3>
                <p className="text-sm text-red-700 mt-1">
                  Please check your network connection and try refreshing the dashboard.
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
