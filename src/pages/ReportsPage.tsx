import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  FileText, 
  Plus, 
  BarChart3, 
  Settings,
  RefreshCw,
  Search
} from 'lucide-react';
import { useReports } from '../hooks/useReports';
import { ReportsStatsCards } from '../components/reports/ReportsStatsCards';
import { ReportsTable } from '../components/reports/ReportsTable';
import { ReportGenerator } from '../components/reports/ReportGenerator';
import { ReportsAnalytics } from '../components/reports/ReportsAnalytics';
// import type { ReportTemplate } from '../services/reportsService';

type TabType = 'overview' | 'reports' | 'generate' | 'analytics';

export const ReportsPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState<TabType>('overview');
  const [showGenerator, setShowGenerator] = useState(false);
  
  const {
    reports,
    stats,
    templates,
    analytics,
    isLoading,
    filters,
    updateFilters,
    generateReport,
    viewReport,
    editReport,
    deleteReport,
    downloadReport,
    runReport,
    pauseReport,
    createTemplate,
    refreshData,
    isGenerating
  } = useReports();

  const tabs = [
    { id: 'overview' as TabType, label: 'Overview', icon: BarChart3 },
    { id: 'reports' as TabType, label: 'Reports', icon: FileText },
    { id: 'generate' as TabType, label: 'Generate', icon: Plus },
    { id: 'analytics' as TabType, label: 'Analytics', icon: BarChart3 }
  ];

  const handleGenerateReport = async (templateId: string, parameters: Record<string, any>) => {
    try {
      await generateReport(templateId, parameters);
      setShowGenerator(false);
      setActiveTab('reports');
    } catch (error) {
      console.error('Failed to generate report:', error);
    }
  };

  const handleCreateTemplate = () => {
    createTemplate();
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2">
                <FileText className="w-6 h-6 text-blue-600" />
                <h1 className="text-2xl font-bold text-gray-900">Reports</h1>
              </div>
              <div className="hidden md:flex items-center space-x-1 bg-gray-100 rounded-lg p-1">
                {tabs.map((tab) => {
                  const Icon = tab.icon;
                  return (
                    <button
                      key={tab.id}
                      onClick={() => setActiveTab(tab.id)}
                      className={`flex items-center space-x-2 px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                        activeTab === tab.id
                          ? 'bg-white text-blue-600 shadow-sm'
                          : 'text-gray-600 hover:text-gray-900'
                      }`}
                    >
                      <Icon className="w-4 h-4" />
                      <span>{tab.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>
            
            <div className="flex items-center space-x-3">
              {activeTab === 'reports' && (
                <div className="flex items-center space-x-2">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                    <input
                      type="text"
                      placeholder="Search reports..."
                      value={filters.search}
                      onChange={(e) => updateFilters({ search: e.target.value })}
                      className="pl-10 pr-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent w-64"
                    />
                  </div>
                  
                  <select
                    value={filters.type}
                    onChange={(e) => updateFilters({ type: e.target.value })}
                    className="px-3 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    <option value="all">All Types</option>
                    <option value="security">Security</option>
                    <option value="network">Network</option>
                    <option value="compliance">Compliance</option>
                    <option value="performance">Performance</option>
                    <option value="audit">Audit</option>
                    <option value="custom">Custom</option>
                  </select>
                  
                  <select
                    value={filters.status}
                    onChange={(e) => updateFilters({ status: e.target.value })}
                    className="px-3 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    <option value="all">All Status</option>
                    <option value="completed">Completed</option>
                    <option value="running">Running</option>
                    <option value="scheduled">Scheduled</option>
                    <option value="failed">Failed</option>
                    <option value="draft">Draft</option>
                  </select>
                </div>
              )}
              
              <button
                onClick={refreshData}
                className="p-2 text-gray-400 hover:text-gray-600 transition-colors"
                title="Refresh data"
              >
                <RefreshCw className="w-5 h-5" />
              </button>
              
              {activeTab === 'reports' && (
                <button
                  onClick={() => setShowGenerator(true)}
                  className="inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                >
                  <Plus className="w-4 h-4 mr-2" />
                  New Report
                </button>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Tab Navigation */}
      <div className="md:hidden bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex space-x-1 py-2">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex-1 flex items-center justify-center space-x-2 px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                    activeTab === tab.id
                      ? 'bg-blue-100 text-blue-600'
                      : 'text-gray-600 hover:text-gray-900'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Overview Tab */}
        {activeTab === 'overview' && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-8"
          >
            {/* Stats Cards */}
            <div>
              <h2 className="text-lg font-semibold text-gray-900 mb-6">Reports Overview</h2>
              <ReportsStatsCards 
                stats={stats || {
                  totalReports: 0,
                  completedReports: 0,
                  scheduledReports: 0,
                  failedReports: 0,
                  avgGenerationTime: 0,
                  reportsThisMonth: 0
                }}
                isLoading={isLoading}
              />
            </div>

            {/* Recent Reports */}
            <div>
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-lg font-semibold text-gray-900">Recent Reports</h2>
                <button
                  onClick={() => setActiveTab('reports')}
                  className="text-blue-600 hover:text-blue-700 text-sm font-medium"
                >
                  View all →
                </button>
              </div>
              <ReportsTable
                reports={reports.slice(0, 5)}
                isLoading={isLoading}
                onViewReport={viewReport}
                onEditReport={editReport}
                onDeleteReport={deleteReport}
                onDownloadReport={downloadReport}
                onRunReport={runReport}
                onPauseReport={pauseReport}
              />
            </div>

            {/* Quick Actions */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <button
                  onClick={() => setActiveTab('generate')}
                  className="flex items-center space-x-3 p-4 bg-blue-50 rounded-lg hover:bg-blue-100 transition-colors"
                >
                  <Plus className="w-6 h-6 text-blue-600" />
                  <div className="text-left">
                    <div className="font-medium text-gray-900">Generate Report</div>
                    <div className="text-sm text-gray-500">Create a new report</div>
                  </div>
                </button>
                
                <button
                  onClick={() => setActiveTab('analytics')}
                  className="flex items-center space-x-3 p-4 bg-green-50 rounded-lg hover:bg-green-100 transition-colors"
                >
                  <BarChart3 className="w-6 h-6 text-green-600" />
                  <div className="text-left">
                    <div className="font-medium text-gray-900">View Analytics</div>
                    <div className="text-sm text-gray-500">Analyze report performance</div>
                  </div>
                </button>
                
                <button
                  onClick={handleCreateTemplate}
                  className="flex items-center space-x-3 p-4 bg-purple-50 rounded-lg hover:bg-purple-100 transition-colors"
                >
                  <Settings className="w-6 h-6 text-purple-600" />
                  <div className="text-left">
                    <div className="font-medium text-gray-900">Create Template</div>
                    <div className="text-sm text-gray-500">Build custom template</div>
                  </div>
                </button>
              </div>
            </div>
          </motion.div>
        )}

        {/* Reports Tab */}
        {activeTab === 'reports' && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <ReportsTable
              reports={reports}
              isLoading={isLoading}
              onViewReport={viewReport}
              onEditReport={editReport}
              onDeleteReport={deleteReport}
              onDownloadReport={downloadReport}
              onRunReport={runReport}
              onPauseReport={pauseReport}
            />
          </motion.div>
        )}

        {/* Generate Tab */}
        {activeTab === 'generate' && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <ReportGenerator
              templates={templates}
              onGenerateReport={handleGenerateReport}
              onCreateTemplate={handleCreateTemplate}
              isLoading={isLoading || isGenerating}
            />
          </motion.div>
        )}

        {/* Analytics Tab */}
        {activeTab === 'analytics' && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <ReportsAnalytics
              data={analytics ? {
                reportsOverTime: [
                  { date: '2025-09-01', completed: 12, failed: 2, scheduled: 5 },
                  { date: '2025-09-02', completed: 15, failed: 1, scheduled: 7 },
                  { date: '2025-09-03', completed: 10, failed: 3, scheduled: 4 }
                ],
                reportsByType: [
                  { name: 'Security', value: analytics.reportsByType?.security || 0, color: '#EF4444' },
                  { name: 'Network', value: analytics.reportsByType?.network || 0, color: '#3B82F6' },
                  { name: 'Compliance', value: analytics.reportsByType?.compliance || 0, color: '#10B981' },
                  { name: 'Audit', value: analytics.reportsByType?.audit || 0, color: '#8B5CF6' },
                  { name: 'Performance', value: analytics.reportsByType?.performance || 0, color: '#F59E0B' },
                  { name: 'Custom', value: analytics.reportsByType?.custom || 0, color: '#6B7280' }
                ],
                performanceMetrics: [
                  { metric: 'Generation Time', current: analytics.averageGenerationTime || 0, previous: 42.3, trend: 'up' as const },
                  { metric: 'Success Rate', current: 95.2, previous: 92.1, trend: 'up' as const },
                  { metric: 'Total Reports', current: analytics.totalReports || 0, previous: 156, trend: 'up' as const }
                ],
                topUsers: [
                  { name: 'Admin User', reports: 25, success_rate: 98 },
                  { name: 'Security Analyst', reports: 18, success_rate: 94 },
                  { name: 'Compliance Officer', reports: 12, success_rate: 100 }
                ],
                recentActivity: analytics.recentActivity?.map(activity => ({
                  id: Math.random().toString(),
                  type: activity.action.toLowerCase() === 'generated' ? 'generated' as const :
                        activity.action.toLowerCase() === 'scheduled' ? 'scheduled' as const :
                        'downloaded' as const,
                  reportName: activity.reportName,
                  user: activity.user,
                  timestamp: activity.timestamp
                })) || []
              } : {
                reportsOverTime: [],
                reportsByType: [],
                performanceMetrics: [],
                topUsers: [],
                recentActivity: []
              }}
              isLoading={isLoading}
              onRefresh={refreshData}
            />
          </motion.div>
        )}
      </div>

      {/* Report Generator Modal */}
      {showGenerator && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl shadow-xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b border-gray-200">
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-semibold text-gray-900">Generate New Report</h2>
                <button
                  onClick={() => setShowGenerator(false)}
                  className="text-gray-400 hover:text-gray-600 transition-colors"
                >
                  ✕
                </button>
              </div>
            </div>
            <div className="p-6">
              <ReportGenerator
                templates={templates}
                onGenerateReport={handleGenerateReport}
                onCreateTemplate={handleCreateTemplate}
                isLoading={isLoading || isGenerating}
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};