// Mock Threat Detection Service
import { ThreatAlert, ThreatStats, ThreatFilters } from './threatDetectionService';
import { 
  generateMockThreats, 
  generateMockThreatStats 
} from './mockData';
import { createMockResponse } from './mockApiClient';
import { ApiResponse } from '@/types';

export class MockThreatDetectionService {
  private threats: ThreatAlert[] = generateMockThreats();

  async getThreats(filters: ThreatFilters = {}): Promise<ApiResponse<ThreatAlert[]>> {
    let filteredThreats = [...this.threats];

    // Apply filters
    if (filters.severity?.length) {
      filteredThreats = filteredThreats.filter(threat => 
        filters.severity!.includes(threat.severity)
      );
    }

    if (filters.status?.length) {
      filteredThreats = filteredThreats.filter(threat => 
        filters.status!.includes(threat.status)
      );
    }

    if (filters.search) {
      const searchLower = filters.search.toLowerCase();
      filteredThreats = filteredThreats.filter(threat => 
        threat.title.toLowerCase().includes(searchLower) ||
        threat.description.toLowerCase().includes(searchLower)
      );
    }

    // Simulate network delay
    await new Promise(resolve => setTimeout(resolve, Math.random() * 300 + 100));

    return createMockResponse(filteredThreats);
  }

  async getThreatById(id: string): Promise<ApiResponse<ThreatAlert>> {
    await new Promise(resolve => setTimeout(resolve, 200));
    
    const threat = this.threats.find(t => t.id === id);
    if (!threat) {
      throw new Error('Threat not found');
    }

    return createMockResponse(threat);
  }

  async updateThreatStatus(id: string, status: ThreatAlert['status']): Promise<ApiResponse<ThreatAlert>> {
    await new Promise(resolve => setTimeout(resolve, 150));
    
    const threatIndex = this.threats.findIndex(t => t.id === id);
    if (threatIndex === -1) {
      throw new Error('Threat not found');
    }

    this.threats[threatIndex].status = status;
    return createMockResponse(this.threats[threatIndex]);
  }

  async getThreatStats(): Promise<ApiResponse<ThreatStats>> {
    await new Promise(resolve => setTimeout(resolve, 100));
    return createMockResponse(generateMockThreatStats());
  }

  async analyzeThreat(id: string): Promise<ApiResponse<{ analysis: string; recommendations: string[] }>> {
    await new Promise(resolve => setTimeout(resolve, 2000)); // Longer delay for analysis
    
    const threat = this.threats.find(t => t.id === id);
    if (!threat) {
      throw new Error('Threat not found');
    }

    const analysis = `Advanced analysis of ${threat.title}: The threat shows characteristics of ${threat.type} with ${threat.severity} severity level. Machine learning models indicate a ${Math.floor(Math.random() * 40 + 60)}% confidence level in the classification.`;
    
    const recommendations = [
      `Implement immediate containment measures for affected systems`,
      `Update security policies to prevent similar ${threat.type} incidents`,
      `Schedule security awareness training for affected departments`,
      `Review and strengthen monitoring for ${threat.type} indicators`
    ];

    return createMockResponse({ analysis, recommendations });
  }

  async createThreat(threatData: Partial<ThreatAlert>): Promise<ApiResponse<ThreatAlert>> {
    await new Promise(resolve => setTimeout(resolve, 300));
    
    const newThreat: ThreatAlert = {
      id: `TH-${Date.now()}`,
      title: threatData.title || 'New Threat',
      severity: threatData.severity || 'medium',
      source: threatData.source || 'Manual Entry',
      timestamp: new Date().toISOString(),
      status: threatData.status || 'active',
      description: threatData.description || 'Threat created manually',
      type: threatData.type || 'Unknown',
      affectedSystems: threatData.affectedSystems || [],
      indicators: threatData.indicators || [],
      mitigations: threatData.mitigations || []
    };

    this.threats.unshift(newThreat);
    return createMockResponse(newThreat);
  }
}

export const mockThreatDetectionService = new MockThreatDetectionService();