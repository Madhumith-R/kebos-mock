// Mock Dashboard Service
import { generateMockDashboardData } from './mockData';
import { createMockResponse } from './mockApiClient';
import { ApiResponse } from '@/types';

export interface DashboardData {
  threatStats: {
    total: number;
    active: number;
    resolved: number;
    critical: number;
    high: number;
    medium: number;
    low: number;
  };
  recentThreats: any[];
  systemHealth: {
    status: string;
    services: Array<{
      name: string;
      status: string;
      uptime: string;
    }>;
  };
  networkMetrics: {
    totalTraffic: string;
    threatBlocked: number;
    bandwidth: string;
    activeConnections: number;
  };
}

export class MockDashboardService {
  async getDashboardData(): Promise<ApiResponse<DashboardData>> {
    // Simulate loading time
    await new Promise(resolve => setTimeout(resolve, 500));
    
    const dashboardData = generateMockDashboardData();
    return createMockResponse(dashboardData);
  }

  async getSystemHealth(): Promise<ApiResponse<DashboardData['systemHealth']>> {
    await new Promise(resolve => setTimeout(resolve, 200));
    
    const data = generateMockDashboardData();
    return createMockResponse(data.systemHealth);
  }

  async getNetworkMetrics(): Promise<ApiResponse<DashboardData['networkMetrics']>> {
    await new Promise(resolve => setTimeout(resolve, 150));
    
    const data = generateMockDashboardData();
    return createMockResponse(data.networkMetrics);
  }

  async getThreatTrends(): Promise<ApiResponse<{ labels: string[]; data: number[] }>> {
    await new Promise(resolve => setTimeout(resolve, 300));
    
    const labels = Array.from({ length: 7 }, (_, i) => {
      const date = new Date();
      date.setDate(date.getDate() - (6 - i));
      return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
    });
    
    const data = Array.from({ length: 7 }, () => Math.floor(Math.random() * 50) + 10);
    
    return createMockResponse({ labels, data });
  }

  async getPerformanceMetrics(): Promise<ApiResponse<{
    cpu: number;
    memory: number;
    disk: number;
    network: number;
  }>> {
    await new Promise(resolve => setTimeout(resolve, 100));
    
    return createMockResponse({
      cpu: Math.floor(Math.random() * 30) + 20, // 20-50%
      memory: Math.floor(Math.random() * 25) + 35, // 35-60%
      disk: Math.floor(Math.random() * 20) + 40, // 40-60%
      network: Math.floor(Math.random() * 40) + 30 // 30-70%
    });
  }
}

export const mockDashboardService = new MockDashboardService();