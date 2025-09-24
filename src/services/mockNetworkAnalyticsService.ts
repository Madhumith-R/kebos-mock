// Mock Network Analytics Service
import { generateMockNetworkData } from './mockData';
import { createMockResponse } from './mockApiClient';
import { ApiResponse } from '@/types';

export interface NetworkMetrics {
  bandwidth: Array<{
    time: string;
    inbound: number;
    outbound: number;
  }>;
  threatDetections: Array<{
    time: string;
    count: number;
  }>;
}

export interface TrafficSource {
  ip: string;
  traffic: string;
  country: string;
}

export class MockNetworkAnalyticsService {
  async getNetworkMetrics(): Promise<ApiResponse<NetworkMetrics>> {
    await new Promise(resolve => setTimeout(resolve, 400));
    
    const data = generateMockNetworkData();
    return createMockResponse(data.realTimeMetrics);
  }

  async getTopTrafficSources(): Promise<ApiResponse<TrafficSource[]>> {
    await new Promise(resolve => setTimeout(resolve, 250));
    
    const data = generateMockNetworkData();
    return createMockResponse(data.topTrafficSources);
  }

  async getNetworkHealth(): Promise<ApiResponse<{
    status: string;
    latency: number;
    packetLoss: number;
    uptime: string;
  }>> {
    await new Promise(resolve => setTimeout(resolve, 200));
    
    return createMockResponse({
      status: 'healthy',
      latency: Math.floor(Math.random() * 50) + 10, // 10-60ms
      packetLoss: Math.random() * 2, // 0-2%
      uptime: '99.8%'
    });
  }

  async getTrafficAnalysis(timeRange: string): Promise<ApiResponse<{
    totalVolume: string;
    peakTime: string;
    averageBandwidth: string;
    protocols: Array<{ name: string; percentage: number }>;
  }>> {
    await new Promise(resolve => setTimeout(resolve, 500));
    
    console.log(`[Mock] Analyzing traffic for time range: ${timeRange}`);
    
    return createMockResponse({
      totalVolume: '156.7 GB',
      peakTime: '14:30 UTC',
      averageBandwidth: '850 Mbps',
      protocols: [
        { name: 'HTTPS', percentage: 65 },
        { name: 'HTTP', percentage: 20 },
        { name: 'SSH', percentage: 8 },
        { name: 'FTP', percentage: 4 },
        { name: 'Other', percentage: 3 }
      ]
    });
  }

  async getGeoTraffic(): Promise<ApiResponse<Array<{
    country: string;
    requests: number;
    threats: number;
    blocked: number;
  }>>> {
    await new Promise(resolve => setTimeout(resolve, 300));
    
    return createMockResponse([
      { country: 'United States', requests: 15678, threats: 234, blocked: 189 },
      { country: 'United Kingdom', requests: 8945, threats: 156, blocked: 134 },
      { country: 'Germany', requests: 6543, threats: 89, blocked: 67 },
      { country: 'China', requests: 4321, threats: 345, blocked: 312 },
      { country: 'Russia', requests: 3210, threats: 456, blocked: 445 }
    ]);
  }

  async getAnomalyDetection(): Promise<ApiResponse<Array<{
    timestamp: string;
    type: string;
    severity: string;
    description: string;
    affected_ips: string[];
  }>>> {
    await new Promise(resolve => setTimeout(resolve, 600));
    
    return createMockResponse([
      {
        timestamp: new Date(Date.now() - 30000).toISOString(),
        type: 'Bandwidth Spike',
        severity: 'medium',
        description: 'Unusual bandwidth increase detected',
        affected_ips: ['192.168.1.45', '192.168.1.67']
      },
      {
        timestamp: new Date(Date.now() - 120000).toISOString(),
        type: 'Port Scan',
        severity: 'high',
        description: 'Sequential port scanning detected',
        affected_ips: ['203.0.113.25']
      }
    ]);
  }
}

export const mockNetworkAnalyticsService = new MockNetworkAnalyticsService();