import { 
  Report, 
  ReportTemplate, 
  // ReportSection, 
  // ReportFilters, 
  // ReportSchedule, 
  ReportGenerationRequest,
  ReportAnalytics,
  ReportType, 
  ReportStatus, 
  ReportFormat 
} from './reportsService';

class MockReportsService {
  private reports: Report[] = [
    {
      id: 'report-1',
      name: 'Weekly Security Summary',
      description: 'Comprehensive security overview for the past week',
      type: 'security',
      status: 'completed',
      format: 'pdf',
      schedule: {
        enabled: true,
        frequency: 'weekly',
        time: '09:00',
        dayOfWeek: 1,
        timezone: 'UTC',
        recipients: ['admin@company.com', 'security@company.com'],
        format: 'pdf'
      },
      filters: {
        dateRange: {
          start: '2025-09-08T00:00:00Z',
          end: '2025-09-15T00:00:00Z',
          preset: '7d'
        },
        severity: ['high', 'critical']
      },
      createdBy: 'admin@company.com',
      createdAt: '2025-09-01T10:00:00Z',
      lastRun: '2025-09-15T09:00:00Z',
      nextRun: '2025-09-22T09:00:00Z',
      fileSize: 2.5 * 1024 * 1024, // 2.5MB
      downloadUrl: '/api/reports/report-1/download',
      tags: ['security', 'weekly', 'automated']
    },
    {
      id: 'report-2',
      name: 'Network Traffic Analysis',
      description: 'Detailed analysis of network traffic patterns and anomalies',
      type: 'network',
      status: 'generating',
      format: 'xlsx',
      filters: {
        dateRange: {
          start: '2025-09-14T00:00:00Z',
          end: '2025-09-15T00:00:00Z',
          preset: '24h'
        }
      },
      createdBy: 'network.admin@company.com',
      createdAt: '2025-09-15T08:30:00Z',
      tags: ['network', 'traffic', 'analysis']
    },
    {
      id: 'report-3',
      name: 'Compliance Audit Report',
      description: 'Monthly compliance status and audit findings',
      type: 'compliance',
      status: 'completed',
      format: 'pdf',
      schedule: {
        enabled: true,
        frequency: 'monthly',
        time: '08:00',
        dayOfMonth: 1,
        timezone: 'UTC',
        recipients: ['compliance@company.com', 'legal@company.com'],
        format: 'pdf'
      },
      filters: {
        dateRange: {
          start: '2025-08-01T00:00:00Z',
          end: '2025-08-31T23:59:59Z',
          preset: '30d'
        }
      },
      createdBy: 'compliance@company.com',
      createdAt: '2025-08-15T12:00:00Z',
      lastRun: '2025-09-01T08:00:00Z',
      nextRun: '2025-10-01T08:00:00Z',
      fileSize: 4.2 * 1024 * 1024, // 4.2MB
      downloadUrl: '/api/reports/report-3/download',
      tags: ['compliance', 'audit', 'monthly']
    },
    {
      id: 'report-4',
      name: 'System Performance Dashboard',
      description: 'Real-time system performance metrics and trends',
      type: 'performance',
      status: 'failed',
      format: 'json',
      filters: {
        dateRange: {
          start: '2025-09-15T00:00:00Z',
          end: '2025-09-15T12:00:00Z',
          preset: '1h'
        }
      },
      createdBy: 'sysadmin@company.com',
      createdAt: '2025-09-15T11:45:00Z',
      tags: ['performance', 'system', 'metrics']
    },
    {
      id: 'report-5',
      name: 'Custom Threat Intelligence Report',
      description: 'Customized threat intelligence report with specific IOCs',
      type: 'custom',
      status: 'draft',
      format: 'html',
      filters: {
        dateRange: {
          start: '2025-09-01T00:00:00Z',
          end: '2025-09-15T00:00:00Z',
          preset: 'custom'
        },
        categories: ['malware', 'phishing'],
        severity: ['medium', 'high', 'critical']
      },
      createdBy: 'analyst@company.com',
      createdAt: '2025-09-15T14:20:00Z',
      tags: ['threat-intel', 'custom', 'iocs']
    }
  ];

  private templates: ReportTemplate[] = [
    {
      id: 'template-1',
      name: 'Security Executive Summary',
      description: 'High-level security overview for executives',
      type: 'security',
      category: 'executive',
      sections: [
        {
          id: 'section-1',
          title: 'Threat Overview',
          type: 'summary',
          config: { style: 'executive' },
          dataSource: 'threats',
          visible: true,
          order: 1
        },
        {
          id: 'section-2',
          title: 'Security Metrics',
          type: 'chart',
          config: { chartType: 'bar', showTrends: true },
          dataSource: 'security-metrics',
          visible: true,
          order: 2
        },
        {
          id: 'section-3',
          title: 'Risk Assessment',
          type: 'table',
          config: { sortable: true, filterable: true },
          dataSource: 'risk-assessment',
          visible: true,
          order: 3
        }
      ],
      defaultFilters: {
        dateRange: {
          start: '',
          end: '',
          preset: '30d'
        },
        severity: ['high', 'critical']
      },
      isCustomizable: true,
      previewData: {
        threatsDetected: 45,
        threatsBlocked: 42,
        riskScore: 'Medium'
      }
    },
    {
      id: 'template-2',
      name: 'Network Operations Report',
      description: 'Comprehensive network performance and security analysis',
      type: 'network',
      category: 'technical',
      sections: [
        {
          id: 'section-1',
          title: 'Bandwidth Utilization',
          type: 'chart',
          config: { chartType: 'line', realTime: true },
          dataSource: 'bandwidth',
          visible: true,
          order: 1
        },
        {
          id: 'section-2',
          title: 'Traffic Analysis',
          type: 'table',
          config: { pagination: true, exportable: true },
          dataSource: 'traffic-flows',
          visible: true,
          order: 2
        },
        {
          id: 'section-3',
          title: 'Security Events',
          type: 'metrics',
          config: { layout: 'grid' },
          dataSource: 'network-security',
          visible: true,
          order: 3
        }
      ],
      defaultFilters: {
        dateRange: {
          start: '',
          end: '',
          preset: '24h'
        }
      },
      isCustomizable: true
    },
    {
      id: 'template-3',
      name: 'Compliance Status Report',
      description: 'Regulatory compliance status and audit findings',
      type: 'compliance',
      category: 'regulatory',
      sections: [
        {
          id: 'section-1',
          title: 'Compliance Score',
          type: 'summary',
          config: { showScore: true, showTrends: true },
          dataSource: 'compliance-score',
          visible: true,
          order: 1
        },
        {
          id: 'section-2',
          title: 'Policy Violations',
          type: 'table',
          config: { highlightCritical: true },
          dataSource: 'policy-violations',
          visible: true,
          order: 2
        },
        {
          id: 'section-3',
          title: 'Remediation Actions',
          type: 'table',
          config: { trackProgress: true },
          dataSource: 'remediation',
          visible: true,
          order: 3
        }
      ],
      defaultFilters: {
        dateRange: {
          start: '',
          end: '',
          preset: '30d'
        }
      },
      isCustomizable: false
    }
  ];

  async getReports(filters?: {
    type?: ReportType;
    status?: ReportStatus;
    search?: string;
    limit?: number;
    offset?: number;
  }): Promise<{ reports: Report[]; total: number }> {
    await this.simulateDelay();
    
    let filteredReports = [...this.reports];
    
    if (filters?.type) {
      filteredReports = filteredReports.filter(r => r.type === filters.type);
    }
    
    if (filters?.status) {
      filteredReports = filteredReports.filter(r => r.status === filters.status);
    }
    
    if (filters?.search) {
      const search = filters.search.toLowerCase();
      filteredReports = filteredReports.filter(r => 
        r.name.toLowerCase().includes(search) ||
        r.description.toLowerCase().includes(search) ||
        r.tags.some(tag => tag.toLowerCase().includes(search))
      );
    }
    
    const total = filteredReports.length;
    const offset = filters?.offset || 0;
    const limit = filters?.limit || 10;
    
    const paginatedReports = filteredReports.slice(offset, offset + limit);
    
    return {
      reports: paginatedReports,
      total
    };
  }

  async getReport(id: string): Promise<Report> {
    await this.simulateDelay();
    const report = this.reports.find(r => r.id === id);
    if (!report) {
      throw new Error(`Report with id ${id} not found`);
    }
    return report;
  }

  async createReport(request: ReportGenerationRequest): Promise<Report> {
    await this.simulateDelay(1000);
    
    const newReport: Report = {
      id: `report-${Date.now()}`,
      name: request.name,
      description: request.description || '',
      type: request.type,
      status: 'generating',
      format: request.format,
      schedule: request.schedule,
      filters: request.filters,
      createdBy: 'current-user@company.com',
      createdAt: new Date().toISOString(),
      tags: request.tags || []
    };
    
    this.reports.unshift(newReport);
    
    // Simulate report generation completing after some time
    setTimeout(() => {
      const reportIndex = this.reports.findIndex(r => r.id === newReport.id);
      if (reportIndex !== -1) {
        this.reports[reportIndex].status = 'completed';
        this.reports[reportIndex].fileSize = Math.random() * 5 * 1024 * 1024; // Random size up to 5MB
        this.reports[reportIndex].downloadUrl = `/api/reports/${newReport.id}/download`;
      }
    }, 3000);
    
    return newReport;
  }

  async updateReport(id: string, updates: Partial<Report>): Promise<Report> {
    await this.simulateDelay();
    const reportIndex = this.reports.findIndex(r => r.id === id);
    if (reportIndex === -1) {
      throw new Error(`Report with id ${id} not found`);
    }
    
    this.reports[reportIndex] = { ...this.reports[reportIndex], ...updates };
    return this.reports[reportIndex];
  }

  async deleteReport(id: string): Promise<void> {
    await this.simulateDelay();
    const reportIndex = this.reports.findIndex(r => r.id === id);
    if (reportIndex === -1) {
      throw new Error(`Report with id ${id} not found`);
    }
    this.reports.splice(reportIndex, 1);
  }

  async duplicateReport(id: string, name: string): Promise<Report> {
    await this.simulateDelay();
    const originalReport = this.reports.find(r => r.id === id);
    if (!originalReport) {
      throw new Error(`Report with id ${id} not found`);
    }
    
    const duplicatedReport: Report = {
      ...originalReport,
      id: `report-${Date.now()}`,
      name,
      status: 'draft',
      createdAt: new Date().toISOString(),
      lastRun: undefined,
      nextRun: undefined,
      fileSize: undefined,
      downloadUrl: undefined
    };
    
    this.reports.unshift(duplicatedReport);
    return duplicatedReport;
  }

  async generateReport(id: string): Promise<{ jobId: string }> {
    await this.simulateDelay();
    const reportIndex = this.reports.findIndex(r => r.id === id);
    if (reportIndex === -1) {
      throw new Error(`Report with id ${id} not found`);
    }
    
    this.reports[reportIndex].status = 'generating';
    
    const jobId = `job-${Date.now()}`;
    
    // Simulate report generation
    setTimeout(() => {
      if (reportIndex !== -1) {
        this.reports[reportIndex].status = 'completed';
        this.reports[reportIndex].lastRun = new Date().toISOString();
        this.reports[reportIndex].fileSize = Math.random() * 5 * 1024 * 1024;
        this.reports[reportIndex].downloadUrl = `/api/reports/${id}/download`;
      }
    }, 5000);
    
    return { jobId };
  }

  async getReportStatus(id: string): Promise<{ status: ReportStatus; progress?: number; error?: string }> {
    await this.simulateDelay(200);
    const report = this.reports.find(r => r.id === id);
    if (!report) {
      throw new Error(`Report with id ${id} not found`);
    }
    
    let progress: number | undefined;
    if (report.status === 'generating') {
      progress = Math.floor(Math.random() * 100);
    }
    
    let error: string | undefined;
    if (report.status === 'failed') {
      error = 'Failed to retrieve data from threat detection service';
    }
    
    return {
      status: report.status,
      progress,
      error
    };
  }

  async downloadReport(id: string, format?: ReportFormat): Promise<Blob> {
    await this.simulateDelay(500);
    // Return a mock blob for demonstration
    const content = `Mock report content for report ${id} in ${format || 'default'} format`;
    return new Blob([content], { type: 'application/octet-stream' });
  }

  async getTemplates(category?: string): Promise<ReportTemplate[]> {
    await this.simulateDelay();
    if (category) {
      return this.templates.filter(t => t.category === category);
    }
    return this.templates;
  }

  async getTemplate(id: string): Promise<ReportTemplate> {
    await this.simulateDelay();
    const template = this.templates.find(t => t.id === id);
    if (!template) {
      throw new Error(`Template with id ${id} not found`);
    }
    return template;
  }

  async getAnalytics(timeRange?: string): Promise<ReportAnalytics> {
    await this.simulateDelay(800);
    
    // Suppress unused parameter warning
    console.log('Analytics for time range:', timeRange || 'all');
    
    return {
      totalReports: this.reports.length,
      reportsByType: {
        security: this.reports.filter(r => r.type === 'security').length,
        network: this.reports.filter(r => r.type === 'network').length,
        compliance: this.reports.filter(r => r.type === 'compliance').length,
        audit: this.reports.filter(r => r.type === 'audit').length,
        performance: this.reports.filter(r => r.type === 'performance').length,
        custom: this.reports.filter(r => r.type === 'custom').length
      },
      reportsByStatus: {
        draft: this.reports.filter(r => r.status === 'draft').length,
        generating: this.reports.filter(r => r.status === 'generating').length,
        completed: this.reports.filter(r => r.status === 'completed').length,
        failed: this.reports.filter(r => r.status === 'failed').length,
        scheduled: this.reports.filter(r => r.status === 'scheduled').length,
        expired: this.reports.filter(r => r.status === 'expired').length
      },
      reportsByFormat: {
        pdf: this.reports.filter(r => r.format === 'pdf').length,
        csv: this.reports.filter(r => r.format === 'csv').length,
        xlsx: this.reports.filter(r => r.format === 'xlsx').length,
        json: this.reports.filter(r => r.format === 'json').length,
        html: this.reports.filter(r => r.format === 'html').length
      },
      averageGenerationTime: 45.6, // seconds
      mostUsedTemplates: [
        { templateId: 'template-1', name: 'Security Executive Summary', usage: 15 },
        { templateId: 'template-2', name: 'Network Operations Report', usage: 12 },
        { templateId: 'template-3', name: 'Compliance Status Report', usage: 8 }
      ],
      recentActivity: [
        {
          action: 'Generated',
          reportName: 'Weekly Security Summary',
          user: 'admin@company.com',
          timestamp: '2025-09-15T09:00:00Z'
        },
        {
          action: 'Created',
          reportName: 'Custom Threat Intelligence Report',
          user: 'analyst@company.com',
          timestamp: '2025-09-15T14:20:00Z'
        },
        {
          action: 'Scheduled',
          reportName: 'Compliance Audit Report',
          user: 'compliance@company.com',
          timestamp: '2025-09-15T08:15:00Z'
        }
      ]
    };
  }

  async getCategories(): Promise<string[]> {
    await this.simulateDelay();
    return ['executive', 'technical', 'regulatory', 'operational', 'custom'];
  }

  async getTags(): Promise<string[]> {
    await this.simulateDelay();
    return [
      'security', 'network', 'compliance', 'audit', 'performance',
      'weekly', 'monthly', 'daily', 'automated', 'custom',
      'threat-intel', 'iocs', 'metrics', 'analysis'
    ];
  }

  async getFormats(): Promise<ReportFormat[]> {
    await this.simulateDelay();
    return ['pdf', 'csv', 'xlsx', 'json', 'html'];
  }

  private async simulateDelay(ms: number = 500): Promise<void> {
    return new Promise(resolve => setTimeout(resolve, ms));
  }
}

export const mockReportsService = new MockReportsService();