// Mock API Client - Simulates real API responses with mock data
// This replaces the real apiClient for the mock frontend version

import { ApiResponse } from '@/types';

class MockApiClient {
  private simulateNetworkDelay = () => {
    // Simulate realistic network delay (100-500ms)
    return new Promise(resolve => setTimeout(resolve, Math.random() * 400 + 100));
  };

  async get<T>(url: string, config?: any): Promise<{ data: T }> {
    await this.simulateNetworkDelay();
    
    // Log the request for debugging
    console.log(`[Mock API] GET ${url}`, config);
    
    // Simulate successful response
    return {
      data: {} as T // This will be overridden by specific mock services
    };
  }

  async post<T>(url: string, data?: any, config?: any): Promise<{ data: T }> {
    await this.simulateNetworkDelay();
    
    console.log(`[Mock API] POST ${url}`, data, config);
    
    return {
      data: {} as T
    };
  }

  async put<T>(url: string, data?: any, config?: any): Promise<{ data: T }> {
    await this.simulateNetworkDelay();
    
    console.log(`[Mock API] PUT ${url}`, data, config);
    
    return {
      data: {} as T
    };
  }

  async delete<T>(url: string, config?: any): Promise<{ data: T }> {
    await this.simulateNetworkDelay();
    
    console.log(`[Mock API] DELETE ${url}`, config);
    
    return {
      data: {} as T
    };
  }

  async patch<T>(url: string, data?: any, config?: any): Promise<{ data: T }> {
    await this.simulateNetworkDelay();
    
    console.log(`[Mock API] PATCH ${url}`, data, config);
    
    return {
      data: {} as T
    };
  }
}

// Export the mock client
export const mockApiClient = new MockApiClient();

// Helper function to create mock API responses
export const createMockResponse = <T>(data: T, success = true, message = 'Success'): ApiResponse<T> => ({
  success,
  data,
  message,
  timestamp: new Date().toISOString()
});

// Mock WebSocket for real-time features
export class MockWebSocket {
  private listeners: { [key: string]: Function[] } = {};
  private isConnected = false;

  constructor(private url: string) {
    console.log(`[Mock WebSocket] Connecting to ${url}`);
    // Suppress unused parameter warning
    console.log('URL:', this.url);
    // Simulate connection after delay
    setTimeout(() => {
      this.isConnected = true;
      this.emit('connect');
      
      // Start sending mock real-time updates
      this.startMockUpdates();
    }, 1000);
  }

  on(event: string, callback: Function) {
    if (!this.listeners[event]) {
      this.listeners[event] = [];
    }
    this.listeners[event].push(callback);
  }

  emit(event: string, data?: any) {
    if (this.listeners[event]) {
      this.listeners[event].forEach(callback => callback(data));
    }
  }

  private startMockUpdates() {
    // Simulate real-time threat updates every 10 seconds
    setInterval(() => {
      if (this.isConnected) {
        this.emit('threat_update', {
          type: 'new_threat',
          data: {
            id: `TH-${Date.now()}`,
            title: 'Real-time Threat Detected',
            severity: Math.random() > 0.7 ? 'high' : 'medium',
            timestamp: new Date().toISOString()
          }
        });
      }
    }, 10000);

    // Simulate system status updates every 30 seconds
    setInterval(() => {
      if (this.isConnected) {
        this.emit('system_status', {
          cpu: Math.random() * 100,
          memory: Math.random() * 100,
          threats_blocked: Math.floor(Math.random() * 50)
        });
      }
    }, 30000);
  }

  disconnect() {
    this.isConnected = false;
    this.emit('disconnect');
  }
}

export const createMockWebSocket = (url: string) => new MockWebSocket(url);