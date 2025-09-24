import { useState, useEffect } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { reportsService } from '../services/reportsService';
import { mockReportsService } from '../services/mockReportsService';

// Types
export interface Report {
  id: string;
  name: string;
  type: 'security' | 'network' | 'compliance' | 'performance' | 'audit' | 'custom';
  status: 'completed' | 'running' | 'scheduled' | 'failed' | 'draft';
  format: 'pdf' | 'csv' | 'json' | 'xlsx';
  createdAt: string;
  completedAt?: string;
  createdBy: string;
  size?: string;
  description?: string;
  tags?: string[];
  priority: 'low' | 'medium' | 'high' | 'critical';
  nextRun?: string;
}

export interface ReportTemplate {
  id: string;
  name: string;
  description: string;
  type: 'security' | 'network' | 'compliance' | 'performance' | 'audit' | 'custom';
  estimatedTime: string;
  frequency: 'daily' | 'weekly' | 'monthly' | 'quarterly' | 'annual' | 'on-demand';
  popularity: number;
  lastUsed?: string;
  parameters: {
    name: string;
    type: 'string' | 'number' | 'date' | 'select' | 'boolean';
    required: boolean;
    options?: string[];
  }[];
}

export interface ReportsStats {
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

export interface ReportAnalyticsData {
  reportsOverTime: Array<{
    date: string;
    completed: number;
    failed: number;
    scheduled: number;
  }>;
  reportsByType: Array<{
    name: string;
    value: number;
    color: string;
  }>;
  performanceMetrics: Array<{
    metric: string;
    current: number;
    previous: number;
    trend: 'up' | 'down' | 'stable';
  }>;
  topUsers: Array<{
    name: string;
    reports: number;
    success_rate: number;
  }>;
  recentActivity: Array<{
    id: string;
    type: 'generated' | 'failed' | 'scheduled' | 'downloaded';
    reportName: string;
    user: string;
    timestamp: string;
  }>;
}

// Configuration
const USE_MOCK_DATA = true; // Toggle between mock and real API
const CACHE_TIME = 5 * 60 * 1000; // 5 minutes
const REFETCH_INTERVAL = 30 * 1000; // 30 seconds for real-time updates

// Main hook
export const useReports = () => {
  const queryClient = useQueryClient();
  const [selectedReport, setSelectedReport] = useState<Report | null>(null);
  const [filters, setFilters] = useState({
    search: '',
    type: 'all',
    status: 'all',
    dateRange: '30d'
  });

  const service = USE_MOCK_DATA ? mockReportsService : reportsService;

  // Queries
  const {
    data: reportsData,
    isLoading: reportsLoading,
    error: reportsError,
    refetch: refetchReports
  } = useQuery({
    queryKey: ['reports', filters],
    queryFn: () => service.getReports({
      type: filters.type === 'all' ? undefined : filters.type as any,
      status: filters.status === 'all' ? undefined : filters.status as any,
      search: filters.search || undefined
    }),
    staleTime: CACHE_TIME,
    refetchInterval: REFETCH_INTERVAL
  });

  const reports = Array.isArray(reportsData) ? reportsData : reportsData?.reports || [];

  const {
    data: analyticsData,
    isLoading: statsLoading,
    error: statsError,
    refetch: refetchStats
  } = useQuery({
    queryKey: ['reports-analytics'],
    queryFn: () => service.getAnalytics(),
    staleTime: CACHE_TIME,
    refetchInterval: REFETCH_INTERVAL
  });

  // Derive stats from analytics
  const stats = analyticsData ? {
    totalReports: analyticsData.totalReports,
    completedReports: analyticsData.reportsByStatus?.completed || 0,
    scheduledReports: analyticsData.reportsByStatus?.scheduled || 0,
    failedReports: analyticsData.reportsByStatus?.failed || 0,
    avgGenerationTime: analyticsData.averageGenerationTime || 0,
    reportsThisMonth: analyticsData.totalReports // Simplified for now
  } : undefined;

  const {
    data: templates = [],
    isLoading: templatesLoading,
    error: templatesError,
    refetch: refetchTemplates
  } = useQuery({
    queryKey: ['report-templates'],
    queryFn: () => service.getTemplates(),
    staleTime: CACHE_TIME
  });

  const {
    data: analytics,
    isLoading: analyticsLoading,
    error: analyticsError,
    refetch: refetchAnalytics
  } = useQuery({
    queryKey: ['reports-analytics-detailed'],
    queryFn: () => service.getAnalytics(),
    staleTime: CACHE_TIME,
    refetchInterval: REFETCH_INTERVAL
  });

  // Mutations
  const generateReportMutation = useMutation({
    mutationFn: ({ templateId }: { templateId: string; parameters: Record<string, any> }) =>
      service.generateReport(templateId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['reports'] });
      queryClient.invalidateQueries({ queryKey: ['reports-analytics'] });
    }
  });

  const deleteReportMutation = useMutation({
    mutationFn: (reportId: string) => service.deleteReport(reportId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['reports'] });
      queryClient.invalidateQueries({ queryKey: ['reports-analytics'] });
      setSelectedReport(null);
    }
  });

  // Simplified mutations for missing methods
  const runReportMutation = useMutation({
    mutationFn: async (reportId: string) => {
      // Use generateReport as fallback
      return service.generateReport(reportId);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['reports'] });
    }
  });

  const pauseReportMutation = useMutation({
    mutationFn: async (_reportId: string) => {
      // Simulate pause by returning a promise
      return Promise.resolve({ success: true });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['reports'] });
    }
  });

  // Actions
  const generateReport = async (templateId: string, parameters: Record<string, any>) => {
    return generateReportMutation.mutateAsync({ templateId, parameters });
  };

  const viewReport = (reportId: string) => {
    const report = Array.isArray(reports) ? reports.find((r: Report) => r.id === reportId) : undefined;
    if (report) {
      setSelectedReport(report);
    }
  };

  const editReport = (reportId: string) => {
    // Navigate to edit form or open modal
    console.log('Edit report:', reportId);
  };

  const deleteReport = async (reportId: string) => {
    if (window.confirm('Are you sure you want to delete this report?')) {
      return deleteReportMutation.mutateAsync(reportId);
    }
  };

  const downloadReport = async (reportId: string) => {
    try {
      const blob = await service.downloadReport(reportId);
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      const report = Array.isArray(reports) ? reports.find((r: Report) => r.id === reportId) : undefined;
      a.download = `${report?.name || 'report'}.${report?.format || 'pdf'}`;
      document.body.appendChild(a);
      a.click();
      window.URL.revokeObjectURL(url);
      document.body.removeChild(a);
    } catch (error) {
      console.error('Download failed:', error);
    }
  };

  const runReport = async (reportId: string) => {
    return runReportMutation.mutateAsync(reportId);
  };

  const pauseReport = async (reportId: string) => {
    return pauseReportMutation.mutateAsync(reportId);
  };

  const createTemplate = () => {
    // Navigate to template creation form
    console.log('Create custom template');
  };

  const updateFilters = (newFilters: Partial<typeof filters>) => {
    setFilters(prev => ({ ...prev, ...newFilters }));
  };

  const refreshData = () => {
    refetchReports();
    refetchStats();
    refetchTemplates();
    refetchAnalytics();
  };

  // Real-time updates (if using WebSocket)
  useEffect(() => {
    if (!USE_MOCK_DATA) {
      // Set up WebSocket connection for real-time updates
      const ws = new WebSocket('ws://localhost:8000/ws/reports');
      
      ws.onmessage = (event) => {
        const data = JSON.parse(event.data);
        if (data.type === 'report_update') {
          queryClient.invalidateQueries({ queryKey: ['reports'] });
          queryClient.invalidateQueries({ queryKey: ['reports-stats'] });
        }
      };

      return () => {
        ws.close();
      };
    }
  }, [queryClient]);

  // Computed values
  const isLoading = reportsLoading || statsLoading || templatesLoading || analyticsLoading;
  const hasError = reportsError || statsError || templatesError || analyticsError;
  const filteredReports = Array.isArray(reports) ? reports.filter((report: Report) => {
    if (filters.search) {
      const searchTerm = filters.search.toLowerCase();
      if (!report.name.toLowerCase().includes(searchTerm) && 
          !report.description?.toLowerCase().includes(searchTerm) &&
          !report.createdBy.toLowerCase().includes(searchTerm)) {
        return false;
      }
    }
    if (filters.type !== 'all' && report.type !== filters.type) {
      return false;
    }
    if (filters.status !== 'all' && report.status !== filters.status) {
      return false;
    }
    return true;
  }) : [];

  return {
    // Data
    reports: filteredReports,
    allReports: reports,
    stats,
    templates,
    analytics,
    selectedReport,
    filters,

    // Loading states
    isLoading,
    reportsLoading,
    statsLoading,
    templatesLoading,
    analyticsLoading,

    // Error states
    hasError,
    reportsError,
    statsError,
    templatesError,
    analyticsError,

    // Mutation states
    isGenerating: generateReportMutation.isPending,
    isDeleting: deleteReportMutation.isPending,
    isRunning: runReportMutation.isPending,
    isPausing: pauseReportMutation.isPending,

    // Actions
    generateReport,
    viewReport,
    editReport,
    deleteReport,
    downloadReport,
    runReport,
    pauseReport,
    createTemplate,
    updateFilters,
    refreshData,
    setSelectedReport,

    // Utils
    clearSelectedReport: () => setSelectedReport(null)
  };
};