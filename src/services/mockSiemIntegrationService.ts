// Mock SIEM Integration Service
import { generateMockSiemData } from './mockData';
import { createMockResponse } from './mockApiClient';
import { ApiResponse } from '@/types';

export interface SiemSystem {
  name: string;
  status: 'connected' | 'error' | 'disconnected';
  lastSync: string;
}

export interface SiemEvent {
  id: string;
  source: string;
  category: string;
  severity: string;
  timestamp: string;
  description: string;
}

export class MockSiemIntegrationService {
  async getConnectedSystems(): Promise<ApiResponse<SiemSystem[]>> {
    await new Promise(resolve => setTimeout(resolve, 300));
    
    const data = generateMockSiemData();
    return createMockResponse(data.connectedSystems);
  }

  async getEventStats(): Promise<ApiResponse<{
    today: number;
    thisWeek: number;
    thisMonth: number;
  }>> {
    await new Promise(resolve => setTimeout(resolve, 200));
    
    const data = generateMockSiemData();
    return createMockResponse(data.eventStats);
  }

  async getRecentEvents(): Promise<ApiResponse<SiemEvent[]>> {
    await new Promise(resolve => setTimeout(resolve, 400));
    
    const data = generateMockSiemData();
    return createMockResponse(data.recentEvents);
  }

  async testConnection(systemName: string): Promise<ApiResponse<{ status: string; responseTime: number }>> {
    await new Promise(resolve => setTimeout(resolve, 1500)); // Longer delay for connection test
    
    console.log(`[Mock] Testing connection to ${systemName}`);
    
    // Simulate occasional connection failures
    const isSuccessful = Math.random() > 0.2; // 80% success rate
    
    return createMockResponse({
      status: isSuccessful ? 'connected' : 'error',
      responseTime: Math.floor(Math.random() * 500) + 100
    });
  }

  async syncEvents(systemName: string): Promise<ApiResponse<{ synced: number; errors: number }>> {
    await new Promise(resolve => setTimeout(resolve, 2000)); // Longer delay for sync
    
    console.log(`[Mock] Syncing events from ${systemName}`);
    
    return createMockResponse({
      synced: Math.floor(Math.random() * 1000) + 500,
      errors: Math.floor(Math.random() * 10)
    });
  }

  async getEventsByCategory(category: string): Promise<ApiResponse<SiemEvent[]>> {
    await new Promise(resolve => setTimeout(resolve, 350));
    
    console.log(`[Mock] Fetching events for category: ${category}`);
    
    // Generate mock events for the specific category
    const mockEvents: SiemEvent[] = Array.from({ length: 5 }, (_, i) => ({
      id: `evt-${category}-${i + 1}`,
      source: ['Splunk', 'QRadar', 'Sentinel'][Math.floor(Math.random() * 3)],
      category,
      severity: ['low', 'medium', 'high', 'critical'][Math.floor(Math.random() * 4)],
      timestamp: new Date(Date.now() - Math.random() * 86400000).toISOString(),
      description: `${category} event detected - ${['suspicious activity', 'policy violation', 'anomaly detected'][Math.floor(Math.random() * 3)]}`
    }));

    return createMockResponse(mockEvents);
  }

  async createCustomRule(rule: {
    name: string;
    description: string;
    conditions: string;
    severity: string;
  }): Promise<ApiResponse<{ id: string; name: string; status: string }>> {
    await new Promise(resolve => setTimeout(resolve, 800));
    
    console.log(`[Mock] Creating custom rule: ${rule.name}`);
    
    return createMockResponse({
      id: `rule-${Date.now()}`,
      name: rule.name,
      status: 'active'
    });
  }
}

export const mockSiemIntegrationService = new MockSiemIntegrationService();