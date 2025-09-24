// Service Registry for Mock Frontend
// This file provides centralized access to all mock services

// Import all mock services
import { mockThreatDetectionService } from './mockThreatDetectionService';
import { mockDashboardService } from './mockDashboardService';
import { mockJobManagementService } from './mockJobManagementService';
import { mockNetworkAnalyticsService } from './mockNetworkAnalyticsService';
import { mockSiemIntegrationService } from './mockSiemIntegrationService';
import { mockAuthService } from './mockAuthService';

// Mock Model Management Service
class MockModelManagementService {
  async getModels() {
    await new Promise(resolve => setTimeout(resolve, 300));
    return {
      success: true,
      data: [
        {
          id: 'model-001',
          name: 'CatBoost Threat Detector',
          version: '1.2.3',
          status: 'active',
          accuracy: 0.94,
          lastTrained: '2025-09-10T14:30:00Z'
        },
        {
          id: 'model-002',
          name: 'Network Anomaly Detector',
          version: '2.1.0',
          status: 'training',
          accuracy: 0.89,
          lastTrained: '2025-09-08T09:15:00Z'
        }
      ]
    };
  }

  async trainModel(modelId: string) {
    console.log(`[Mock] Training model: ${modelId}`);
    await new Promise(resolve => setTimeout(resolve, 1000));
    return {
      success: true,
      data: { jobId: `training-${Date.now()}`, status: 'started' }
    };
  }
}

// Mock Assistant Service
class MockAssistantService {
  async askQuestion(question: string) {
    await new Promise(resolve => setTimeout(resolve, 1500)); // Simulate AI processing time
    
    console.log(`[Mock Assistant] Question: ${question}`);
    
    // Generate context-aware mock responses
    let response = '';
    if (question.toLowerCase().includes('threat')) {
      response = 'Based on current threat intelligence, I can see elevated activity in network intrusion attempts. The CatBoost model indicates a 94% confidence level in recent threat classifications. I recommend immediate review of the active threats in your dashboard.';
    } else if (question.toLowerCase().includes('network')) {
      response = 'Network analysis shows normal traffic patterns with a slight increase in HTTPS traffic (65% of total). Current bandwidth utilization is at 850 Mbps with 523 active connections. No significant anomalies detected in the last 24 hours.';
    } else if (question.toLowerCase().includes('security')) {
      response = 'Security posture is currently stable with 23 active threats being monitored. System health is optimal across all services. I recommend focusing on the 2 critical severity threats that require immediate attention.';
    } else {
      response = `I understand you're asking about "${question}". Based on current platform data, I can provide analysis of threat patterns, network metrics, security recommendations, and system health insights. What specific aspect would you like me to analyze further?`;
    }

    return {
      success: true,
      data: {
        response,
        confidence: Math.random() * 0.3 + 0.7, // 70-100% confidence
        sources: ['Threat Intelligence Database', 'Network Analytics', 'Historical Patterns'],
        timestamp: new Date().toISOString()
      }
    };
  }

  async getThreatIntelligence() {
    await new Promise(resolve => setTimeout(resolve, 400));
    return {
      success: true,
      data: {
        newIndicators: 23,
        updatedRules: 15,
        confidence: 'high',
        lastUpdate: new Date().toISOString()
      }
    };
  }
}

// Export all mock services
export const mockServices = {
  threatDetection: mockThreatDetectionService,
  dashboard: mockDashboardService,
  jobManagement: mockJobManagementService,
  networkAnalytics: mockNetworkAnalyticsService,
  siemIntegration: mockSiemIntegrationService,
  auth: mockAuthService,
  modelManagement: new MockModelManagementService(),
  assistant: new MockAssistantService()
};

// Helper function to initialize mock environment
export const initializeMockEnvironment = () => {
  console.log('🎭 [Mock Environment] Initializing mock services...');
  
  // Set environment indicator
  window.localStorage.setItem('app_mode', 'mock');
  
  // Add mock indicator to page title
  if (document.title && !document.title.includes('(Mock)')) {
    document.title = `${document.title} (Mock)`;
  }
  
  // Add visual indicator to body
  document.body.setAttribute('data-mock-mode', 'true');
  
  console.log('✅ [Mock Environment] All mock services initialized');
};

// Check if we're in mock mode
export const isMockMode = () => {
  return window.localStorage.getItem('app_mode') === 'mock';
};

export default mockServices;