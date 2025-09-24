import { apiClient } from './apiClient';

export interface Report {
  id: string;
  name: string;
  description: string;
  type: ReportType;
  status: ReportStatus;
  format: ReportFormat;
  schedule?: ReportSchedule;
  filters: ReportFilters;
  createdBy: string;
  createdAt: string;
  lastRun?: string;
  nextRun?: string;
  fileSize?: number;
  downloadUrl?: string;
  tags: string[];
}

export interface ReportTemplate {
  id: string;
  name: string;
  description: string;
  type: ReportType;
  category: string;
  sections: ReportSection[];
  defaultFilters: ReportFilters;
  isCustomizable: boolean;
  previewData?: any;
}

export interface ReportSection {
  id: string;
  title: string;
  type: 'chart' | 'table' | 'summary' | 'text' | 'metrics';
  config: any;
  dataSource: string;
  visible: boolean;
  order: number;
}

export interface ReportFilters {
  dateRange: {
    start: string;
    end: string;
    preset?: '1h' | '24h' | '7d' | '30d' | '90d' | 'custom';
  };
  severity?: ('low' | 'medium' | 'high' | 'critical')[];
  categories?: string[];
  users?: string[];
  systems?: string[];
  customFilters?: Record<string, any>;
}

export interface ReportSchedule {
  enabled: boolean;
  frequency: 'daily' | 'weekly' | 'monthly' | 'quarterly';
  time: string; // HH:mm format
  dayOfWeek?: number; // 0-6 for weekly
  dayOfMonth?: number; // 1-31 for monthly
  timezone: string;
  recipients: string[];
  format: ReportFormat;
}

export interface ReportGenerationRequest {
  templateId?: string;
  name: string;
  description?: string;
  type: ReportType;
  format: ReportFormat;
  filters: ReportFilters;
  sections?: ReportSection[];
  schedule?: ReportSchedule;
  tags?: string[];
}

export interface ReportAnalytics {
  totalReports: number;
  reportsByType: Record<ReportType, number>;
  reportsByStatus: Record<ReportStatus, number>;
  reportsByFormat: Record<ReportFormat, number>;
  averageGenerationTime: number;
  mostUsedTemplates: {
    templateId: string;
    name: string;
    usage: number;
  }[];
  recentActivity: {
    action: string;
    reportName: string;
    user: string;
    timestamp: string;
  }[];
}

export type ReportType = 
  | 'security' 
  | 'network' 
  | 'compliance' 
  | 'audit' 
  | 'performance' 
  | 'custom';

export type ReportStatus = 
  | 'draft' 
  | 'generating' 
  | 'completed' 
  | 'failed' 
  | 'scheduled' 
  | 'expired';

export type ReportFormat = 
  | 'pdf' 
  | 'csv' 
  | 'xlsx' 
  | 'json' 
  | 'html';

class ReportsService {
  private baseUrl = '/api/reports';

  // Report Management
  async getReports(filters?: {
    type?: ReportType;
    status?: ReportStatus;
    search?: string;
    limit?: number;
    offset?: number;
  }): Promise<{ reports: Report[]; total: number }> {
    const params = new URLSearchParams();
    if (filters?.type) params.append('type', filters.type);
    if (filters?.status) params.append('status', filters.status);
    if (filters?.search) params.append('search', filters.search);
    if (filters?.limit) params.append('limit', filters.limit.toString());
    if (filters?.offset) params.append('offset', filters.offset.toString());

    const response = await apiClient.get(`${this.baseUrl}?${params.toString()}`);
    return response.data;
  }

  async getReport(id: string): Promise<Report> {
    const response = await apiClient.get(`${this.baseUrl}/${id}`);
    return response.data;
  }

  async createReport(request: ReportGenerationRequest): Promise<Report> {
    const response = await apiClient.post(this.baseUrl, request);
    return response.data;
  }

  async updateReport(id: string, updates: Partial<Report>): Promise<Report> {
    const response = await apiClient.put(`${this.baseUrl}/${id}`, updates);
    return response.data;
  }

  async deleteReport(id: string): Promise<void> {
    await apiClient.delete(`${this.baseUrl}/${id}`);
  }

  async duplicateReport(id: string, name: string): Promise<Report> {
    const response = await apiClient.post(`${this.baseUrl}/${id}/duplicate`, { name });
    return response.data;
  }

  // Report Generation
  async generateReport(id: string): Promise<{ jobId: string }> {
    const response = await apiClient.post(`${this.baseUrl}/${id}/generate`);
    return response.data;
  }

  async getReportStatus(id: string): Promise<{ status: ReportStatus; progress?: number; error?: string }> {
    const response = await apiClient.get(`${this.baseUrl}/${id}/status`);
    return response.data;
  }

  async downloadReport(id: string, format?: ReportFormat): Promise<Blob> {
    const params = format ? `?format=${format}` : '';
    const response = await apiClient.get(`${this.baseUrl}/${id}/download${params}`, {
      responseType: 'blob'
    });
    return response.data;
  }

  // Report Templates
  async getTemplates(category?: string): Promise<ReportTemplate[]> {
    const params = category ? `?category=${category}` : '';
    const response = await apiClient.get(`${this.baseUrl}/templates${params}`);
    return response.data;
  }

  async getTemplate(id: string): Promise<ReportTemplate> {
    const response = await apiClient.get(`${this.baseUrl}/templates/${id}`);
    return response.data;
  }

  async createTemplate(template: Omit<ReportTemplate, 'id'>): Promise<ReportTemplate> {
    const response = await apiClient.post(`${this.baseUrl}/templates`, template);
    return response.data;
  }

  async updateTemplate(id: string, updates: Partial<ReportTemplate>): Promise<ReportTemplate> {
    const response = await apiClient.put(`${this.baseUrl}/templates/${id}`, updates);
    return response.data;
  }

  async deleteTemplate(id: string): Promise<void> {
    await apiClient.delete(`${this.baseUrl}/templates/${id}`);
  }

  // Report Scheduling
  async getScheduledReports(): Promise<Report[]> {
    const response = await apiClient.get(`${this.baseUrl}/scheduled`);
    return response.data;
  }

  async enableSchedule(id: string): Promise<void> {
    await apiClient.post(`${this.baseUrl}/${id}/schedule/enable`);
  }

  async disableSchedule(id: string): Promise<void> {
    await apiClient.post(`${this.baseUrl}/${id}/schedule/disable`);
  }

  async updateSchedule(id: string, schedule: ReportSchedule): Promise<void> {
    await apiClient.put(`${this.baseUrl}/${id}/schedule`, schedule);
  }

  // Report Analytics
  async getAnalytics(timeRange?: string): Promise<ReportAnalytics> {
    const params = timeRange ? `?timeRange=${timeRange}` : '';
    const response = await apiClient.get(`${this.baseUrl}/analytics${params}`);
    return response.data;
  }

  // Report Sharing and Export
  async shareReport(id: string, recipients: string[], message?: string): Promise<void> {
    await apiClient.post(`${this.baseUrl}/${id}/share`, {
      recipients,
      message
    });
  }

  async getReportPreview(id: string): Promise<any> {
    const response = await apiClient.get(`${this.baseUrl}/${id}/preview`);
    return response.data;
  }

  async exportReports(reportIds: string[], format: ReportFormat): Promise<Blob> {
    const response = await apiClient.post(`${this.baseUrl}/export`, {
      reportIds,
      format
    }, {
      responseType: 'blob'
    });
    return response.data;
  }

  // Report Categories and Metadata
  async getCategories(): Promise<string[]> {
    const response = await apiClient.get(`${this.baseUrl}/categories`);
    return response.data;
  }

  async getTags(): Promise<string[]> {
    const response = await apiClient.get(`${this.baseUrl}/tags`);
    return response.data;
  }

  async getFormats(): Promise<ReportFormat[]> {
    const response = await apiClient.get(`${this.baseUrl}/formats`);
    return response.data;
  }
}

export const reportsService = new ReportsService();