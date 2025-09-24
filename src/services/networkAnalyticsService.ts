import { apiClient } from './apiClient';

export interface AnalyticsQuery {
  metrics: string[];
  timeRange: string;
  filters?: Record<string, any>;
  visualization?: string;
}

export interface AnalyticsResult {
  id: string;
  query: AnalyticsQuery;
  data: any[];
  visualization: string;
  metadata: Record<string, any>;
  created_at: string;
}

export interface TrafficPattern {
  id: string;
  name: string;
  description: string;
  pattern_type: string;
  parameters: Record<string, any>;
  is_active: boolean;
  created_at: string;
}

export interface NetworkAnomaly {
  id: string;
  anomaly_type: string;
  severity: string;
  confidence: number;
  description: string;
  timestamp: string;
  metadata: Record<string, any>;
}

export interface NetworkFlow {
  id: string;
  source_ip: string;
  destination_ip: string;
  source_port: number;
  destination_port: number;
  protocol: string;
  bytes: number;
  packets: number;
  timestamp: string;
}

export interface NetworkTopology {
  id: string;
  node_type: string;
  node_id: string;
  name: string;
  connections: string[];
  metadata: Record<string, any>;
}

export interface NetworkStats {
  total_flows: number;
  total_bytes: number;
  total_packets: number;
  unique_ips: number;
  top_protocols: Record<string, number>;
  time_range: string;
}

export interface NetworkAnalyticsData {
  trafficOverTime: {
    labels: string[];
    inbound: number[];
    outbound: number[];
  };
  protocolDistribution: {
    protocol: string;
    count: number;
  }[];
  topSources: {
    ip: string;
    bytes: number;
    packets: number;
    connections: number;
  }[];
  topDestinations: {
    ip: string;
    bytes: number;
    packets: number;
    connections: number;
  }[];
  threatMetrics: {
    total: number;
    high: number;
    medium: number;
    low: number;
    blocked: number;
  };
  bandwidthStats: {
    current: number;
    peak: number;
    average: number;
    unit: string;
  };
}

export interface NetworkNode {
  id: string;
  ip: string;
  hostname: string;
  type: 'server' | 'workstation' | 'router' | 'switch' | 'firewall';
  status: 'online' | 'offline' | 'warning';
  connections: string[];
  threatLevel: 'low' | 'medium' | 'high';
  x?: number;
  y?: number;
}

export interface TrafficFlow {
  id: string;
  sourceIp: string;
  sourcePort: number;
  destinationIp: string;
  destinationPort: number;
  protocol: 'TCP' | 'UDP' | 'ICMP' | 'HTTP' | 'HTTPS';
  bytesIn: number;
  bytesOut: number;
  packetsIn: number;
  packetsOut: number;
  duration: number;
  threatLevel: 'low' | 'medium' | 'high';
  flags: string[];
  timestamp: string;
  blocked: boolean;
}

class NetworkAnalyticsService {
  // Query execution
  async executeQuery(query: AnalyticsQuery): Promise<AnalyticsResult> {
    const response = await apiClient.post('/network/query', query);
    return response.data;
  }

  // Configuration endpoints
  async getAvailableVisualizations(): Promise<string[]> {
    const response = await apiClient.get('/network/visualizations');
    return response.data;
  }

  async getAvailableMetrics(): Promise<string[]> {
    const response = await apiClient.get('/network/metrics');
    return response.data;
  }

  async getAvailableTimeRanges(): Promise<string[]> {
    const response = await apiClient.get('/network/time-ranges');
    return response.data;
  }

  // Traffic patterns
  async getTrafficPatterns(): Promise<TrafficPattern[]> {
    const response = await apiClient.get('/network/patterns');
    return response.data;
  }

  async createTrafficPattern(pattern: Omit<TrafficPattern, 'id' | 'created_at'>): Promise<TrafficPattern> {
    const response = await apiClient.post('/network/patterns', pattern);
    return response.data;
  }

  // Anomaly detection
  async getAnomalies(filters?: Record<string, any>): Promise<NetworkAnomaly[]> {
    const response = await apiClient.get('/network/anomalies', { params: filters });
    return response.data;
  }

  async getAnomalyTypes(): Promise<string[]> {
    const response = await apiClient.get('/network/anomalies/types');
    return response.data;
  }

  // Network flows
  async getNetworkFlows(filters?: Record<string, any>): Promise<NetworkFlow[]> {
    const response = await apiClient.get('/network/flows', { params: filters });
    return response.data;
  }

  // Network topology
  async getNetworkTopology(): Promise<NetworkTopology[]> {
    const response = await apiClient.get('/network/topology');
    return response.data;
  }

  // New methods for enhanced analytics
  async getAnalytics(timeRange: string): Promise<NetworkAnalyticsData> {
    // Mock implementation with realistic data
    console.log('Getting analytics for time range:', timeRange);
    const now = new Date();
    const labels = [];
    const inbound = [];
    const outbound = [];
    
    for (let i = 23; i >= 0; i--) {
      const time = new Date(now.getTime() - i * 60 * 60 * 1000);
      labels.push(time.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }));
      inbound.push(Math.random() * 1000000 + 500000);
      outbound.push(Math.random() * 800000 + 400000);
    }

    return {
      trafficOverTime: { labels, inbound, outbound },
      protocolDistribution: [
        { protocol: 'HTTPS', count: 45672 },
        { protocol: 'HTTP', count: 23451 },
        { protocol: 'TCP', count: 18900 },
        { protocol: 'UDP', count: 12300 },
        { protocol: 'ICMP', count: 2100 }
      ],
      topSources: [
        { ip: '192.168.1.100', bytes: 50000000, packets: 75000, connections: 120 },
        { ip: '10.0.0.15', bytes: 35000000, packets: 52000, connections: 95 },
        { ip: '172.16.0.50', bytes: 28000000, packets: 41000, connections: 78 },
        { ip: '192.168.2.25', bytes: 22000000, packets: 33000, connections: 65 },
        { ip: '10.0.1.8', bytes: 18000000, packets: 27000, connections: 52 }
      ],
      topDestinations: [
        { ip: '8.8.8.8', bytes: 45000000, packets: 68000, connections: 150 },
        { ip: '1.1.1.1', bytes: 38000000, packets: 57000, connections: 130 },
        { ip: '208.67.222.222', bytes: 31000000, packets: 46000, connections: 110 },
        { ip: '74.125.224.72', bytes: 26000000, packets: 39000, connections: 95 },
        { ip: '151.101.1.140', bytes: 21000000, packets: 31000, connections: 80 }
      ],
      threatMetrics: {
        total: 156,
        high: 12,
        medium: 34,
        low: 110,
        blocked: 18
      },
      bandwidthStats: {
        current: 125.6,
        peak: 234.8,
        average: 98.3,
        unit: 'Mbps'
      }
    };
  }

  async getTopology(): Promise<NetworkNode[]> {
    return [
      {
        id: 'node-1',
        ip: '192.168.1.1',
        hostname: 'gateway-router',
        type: 'router',
        status: 'online',
        connections: ['node-2', 'node-3', 'node-4'],
        threatLevel: 'low'
      },
      {
        id: 'node-2',
        ip: '192.168.1.10',
        hostname: 'core-switch',
        type: 'switch',
        status: 'online',
        connections: ['node-1', 'node-5', 'node-6'],
        threatLevel: 'low'
      },
      {
        id: 'node-3',
        ip: '192.168.1.100',
        hostname: 'web-server-01',
        type: 'server',
        status: 'online',
        connections: ['node-1'],
        threatLevel: 'medium'
      },
      {
        id: 'node-4',
        ip: '192.168.1.200',
        hostname: 'firewall-01',
        type: 'firewall',
        status: 'online',
        connections: ['node-1'],
        threatLevel: 'low'
      },
      {
        id: 'node-5',
        ip: '192.168.1.150',
        hostname: 'workstation-01',
        type: 'workstation',
        status: 'online',
        connections: ['node-2'],
        threatLevel: 'low'
      },
      {
        id: 'node-6',
        ip: '192.168.1.151',
        hostname: 'workstation-02',
        type: 'workstation',
        status: 'warning',
        connections: ['node-2'],
        threatLevel: 'high'
      }
    ];
  }

  async getTrafficFlows(timeRange: string): Promise<TrafficFlow[]> {
    console.log('Getting traffic flows for time range:', timeRange);
    const flows: TrafficFlow[] = [];
    const protocols: TrafficFlow['protocol'][] = ['TCP', 'UDP', 'HTTP', 'HTTPS', 'ICMP'];
    const threatLevels: TrafficFlow['threatLevel'][] = ['low', 'medium', 'high'];
    const ips = ['192.168.1.100', '192.168.1.150', '10.0.0.15', '172.16.0.50', '8.8.8.8', '1.1.1.1'];

    for (let i = 0; i < 50; i++) {
      const now = new Date();
      flows.push({
        id: `flow-${i + 1}`,
        sourceIp: ips[Math.floor(Math.random() * ips.length)],
        sourcePort: Math.floor(Math.random() * 65535) + 1024,
        destinationIp: ips[Math.floor(Math.random() * ips.length)],
        destinationPort: Math.floor(Math.random() * 65535) + 1024,
        protocol: protocols[Math.floor(Math.random() * protocols.length)],
        bytesIn: Math.floor(Math.random() * 1000000),
        bytesOut: Math.floor(Math.random() * 1000000),
        packetsIn: Math.floor(Math.random() * 1000),
        packetsOut: Math.floor(Math.random() * 1000),
        duration: Math.floor(Math.random() * 300000),
        threatLevel: threatLevels[Math.floor(Math.random() * threatLevels.length)],
        flags: [],
        timestamp: new Date(now.getTime() - Math.random() * 3600000).toISOString(),
        blocked: Math.random() < 0.1
      });
    }

    return flows.sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());
  }

  async blockFlow(flowId: string): Promise<void> {
    // Mock implementation
    console.log(`Blocking flow ${flowId}`);
    await new Promise(resolve => setTimeout(resolve, 500));
  }

  // Statistics
  async getNetworkStats(timeRange?: string): Promise<NetworkStats> {
    const response = await apiClient.get('/network/stats', { 
      params: timeRange ? { time_range: timeRange } : {}
    });
    return response.data;
  }

  // Real-time data
  async getRealtimeSummary(): Promise<any> {
    const response = await apiClient.get('/network/realtime/summary');
    return response.data;
  }

  async getLatestFlows(limit?: number): Promise<NetworkFlow[]> {
    const response = await apiClient.get('/network/realtime/flows/latest', {
      params: limit ? { limit } : {}
    });
    return response.data;
  }

  // Background jobs
  async startPatternDetectionJob(config: Record<string, any>): Promise<{ job_id: string }> {
    const response = await apiClient.post('/network/jobs/pattern-detection', config);
    return response.data;
  }

  async startAnomalyDetectionJob(config: Record<string, any>): Promise<{ job_id: string }> {
    const response = await apiClient.post('/network/jobs/anomaly-detection', config);
    return response.data;
  }

  // Export
  async exportFlows(filters: Record<string, any>, format: string = 'csv'): Promise<Blob> {
    const response = await apiClient.post('/network/export/flows', 
      { ...filters, format },
      { responseType: 'blob' }
    );
    return response.data;
  }

  // Health and diagnostics
  async getHealth(): Promise<any> {
    const response = await apiClient.get('/network/health');
    return response.data;
  }

  async getDiagnostics(): Promise<any> {
    const response = await apiClient.get('/network/diagnostics');
    return response.data;
  }
}

export const networkAnalyticsService = new NetworkAnalyticsService();
