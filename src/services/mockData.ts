// Mock Data Generator for CTP Frontend
// This file contains all mock data used across the application

import { ThreatAlert, ThreatStats } from '@/services/threatDetectionService';

// Generate realistic threat data
export const generateMockThreats = (): ThreatAlert[] => [
  {
    id: 'TH-2025-001',
    title: 'Suspicious Network Traffic from Unknown IP',
    severity: 'critical',
    source: 'Network Intrusion Detection',
    timestamp: '2025-09-15T10:30:00Z',
    status: 'active',
    description: 'Detected unusual outbound traffic patterns from internal network to suspicious IP addresses in known malicious ranges.',
    type: 'Network Intrusion',
    affectedSystems: ['WEB-SRV-01', 'DB-SRV-02', 'APP-SRV-03'],
    indicators: [
      'IP: 192.168.1.105',
      'Port: 443',
      'Data Volume: 2.3GB',
      'Protocol: HTTPS'
    ],
    mitigations: [
      'Block suspicious IP ranges',
      'Isolate affected systems',
      'Monitor network traffic'
    ]
  },
  {
    id: 'TH-2025-002',
    title: 'Malware Detected in Email Attachment',
    severity: 'high',
    source: 'Email Security Gateway',
    timestamp: '2025-09-15T09:15:00Z',
    status: 'investigating',
    description: 'Email with malicious attachment detected and quarantined. Potential phishing attempt targeting finance department.',
    type: 'Malware',
    affectedSystems: ['MAIL-SRV-01'],
    indicators: [
      'File: invoice_2025.pdf.exe',
      'Hash: 7f3b2c1a9e8d6f4a',
      'Sender: finance@suspicious-domain.com'
    ],
    mitigations: [
      'Quarantine email',
      'Update anti-malware signatures',
      'User awareness training'
    ]
  },
  {
    id: 'TH-2025-003',
    title: 'Failed Login Attempts Detected',
    severity: 'medium',
    source: 'Authentication System',
    timestamp: '2025-09-15T08:45:00Z',
    status: 'resolved',
    description: 'Multiple failed login attempts detected from various IP addresses targeting administrative accounts.',
    type: 'Brute Force Attack',
    affectedSystems: ['AD-SRV-01', 'VPN-GW-01'],
    indicators: [
      'Failed attempts: 150',
      'Target accounts: admin, administrator',
      'Source IPs: Multiple'
    ],
    mitigations: [
      'Account lockout enforced',
      'IP blocking implemented',
      'MFA enabled'
    ]
  },
  {
    id: 'TH-2025-004',
    title: 'Anomalous Database Access Pattern',
    severity: 'high',
    source: 'Database Activity Monitor',
    timestamp: '2025-09-15T07:30:00Z',
    status: 'active',
    description: 'Unusual database query patterns detected outside normal business hours with elevated privileges.',
    type: 'Data Exfiltration',
    affectedSystems: ['DB-SRV-01', 'DB-SRV-03'],
    indicators: [
      'Query volume: 500% above normal',
      'Time: 03:00-05:00',
      'User: service_account_01'
    ],
    mitigations: [
      'Restrict database access',
      'Monitor user activity',
      'Review access permissions'
    ]
  },
  {
    id: 'TH-2025-005',
    title: 'Ransomware Signature Detected',
    severity: 'critical',
    source: 'Endpoint Detection',
    timestamp: '2025-09-15T06:15:00Z',
    status: 'investigating',
    description: 'Potential ransomware activity detected on endpoint systems. File encryption patterns observed.',
    type: 'Ransomware',
    affectedSystems: ['WS-001', 'WS-045', 'WS-089'],
    indicators: [
      'Encrypted files: 245',
      'Ransom note: READ_ME.txt',
      'Process: unknown_process.exe'
    ],
    mitigations: [
      'Isolate affected systems',
      'Restore from backup',
      'Update security policies'
    ]
  },
  {
    id: 'TH-2025-006',
    title: 'Privilege Escalation Attempt',
    severity: 'medium',
    source: 'Host Intrusion Detection',
    timestamp: '2025-09-15T05:00:00Z',
    status: 'false_positive',
    description: 'Detected attempt to escalate privileges using known vulnerability exploit.',
    type: 'Privilege Escalation',
    affectedSystems: ['WEB-SRV-02'],
    indicators: [
      'CVE: CVE-2024-1234',
      'Process: system_update.exe',
      'User: limited_user'
    ],
    mitigations: [
      'Apply security patches',
      'Review user permissions',
      'Monitor system processes'
    ]
  }
];

export const generateMockThreatStats = (): ThreatStats => ({
  total: 156,
  active: 23,
  resolved: 98,
  critical: 8,
  high: 15,
  medium: 67,
  low: 66
});

// Mock Dashboard Data
export const generateMockDashboardData = () => ({
  threatStats: generateMockThreatStats(),
  recentThreats: generateMockThreats().slice(0, 5),
  systemHealth: {
    status: 'healthy',
    services: [
      { name: 'Threat Detection', status: 'online', uptime: '99.8%' },
      { name: 'Network Monitor', status: 'online', uptime: '99.9%' },
      { name: 'SIEM Integration', status: 'warning', uptime: '98.5%' },
      { name: 'AI Assistant', status: 'online', uptime: '99.7%' }
    ]
  },
  networkMetrics: {
    totalTraffic: '2.4TB',
    threatBlocked: 1247,
    bandwidth: '850 Mbps',
    activeConnections: 523
  }
});

// Mock Network Analytics Data
export const generateMockNetworkData = () => ({
  realTimeMetrics: {
    bandwidth: Array.from({ length: 24 }, (_, i) => ({
      time: `${String(i).padStart(2, '0')}:00`,
      inbound: Math.random() * 100 + 50,
      outbound: Math.random() * 80 + 30
    })),
    threatDetections: Array.from({ length: 12 }, (_, i) => ({
      time: `${String(i * 2).padStart(2, '0')}:00`,
      count: Math.floor(Math.random() * 50) + 10
    }))
  },
  topTrafficSources: [
    { ip: '10.0.1.45', traffic: '156.7MB', country: 'Internal' },
    { ip: '203.0.113.25', traffic: '89.3MB', country: 'US' },
    { ip: '198.51.100.67', traffic: '67.8MB', country: 'UK' },
    { ip: '192.0.2.134', traffic: '45.2MB', country: 'DE' }
  ]
});

// Mock Job Manager Data
export const generateMockJobs = () => [
  {
    id: 'job-001',
    name: 'Weekly Threat Analysis',
    status: 'completed' as const,
    progress: 100,
    startTime: '2025-09-15T02:00:00Z',
    duration: '45m 23s',
    type: 'analysis'
  },
  {
    id: 'job-002',
    name: 'Security Patch Deployment',
    status: 'running' as const,
    progress: 67,
    startTime: '2025-09-15T10:15:00Z',
    duration: '12m 45s',
    type: 'deployment'
  },
  {
    id: 'job-003',
    name: 'Log Archive Cleanup',
    status: 'pending' as const,
    progress: 0,
    startTime: null,
    duration: null,
    type: 'maintenance'
  }
];

// Mock SIEM Integration Data
export const generateMockSiemData = () => ({
  connectedSystems: [
    { name: 'Splunk Enterprise', status: 'connected' as const, lastSync: '2025-09-15T10:25:00Z' },
    { name: 'IBM QRadar', status: 'connected' as const, lastSync: '2025-09-15T10:23:00Z' },
    { name: 'Azure Sentinel', status: 'error' as const, lastSync: '2025-09-15T09:45:00Z' }
  ],
  eventStats: {
    today: 15678,
    thisWeek: 98432,
    thisMonth: 456789
  },
  recentEvents: [
    {
      id: 'evt-001',
      source: 'Splunk',
      category: 'Authentication',
      severity: 'medium',
      timestamp: '2025-09-15T10:20:00Z',
      description: 'Multiple failed login attempts detected'
    },
    {
      id: 'evt-002',
      source: 'QRadar',
      category: 'Network',
      severity: 'high',
      timestamp: '2025-09-15T10:18:00Z',
      description: 'Suspicious network traffic identified'
    }
  ]
});

// Mock Assistant Data
export const generateMockAssistantData = () => ({
  recentQueries: [
    {
      id: 'q-001',
      query: 'What are the latest threat indicators for ransomware?',
      timestamp: '2025-09-15T10:15:00Z',
      response: 'Based on current intelligence, key ransomware indicators include...'
    },
    {
      id: 'q-002',
      query: 'Analyze the network traffic anomaly from this morning',
      timestamp: '2025-09-15T09:30:00Z',
      response: 'The traffic anomaly shows patterns consistent with data exfiltration...'
    }
  ],
  threatIntelligence: {
    newIndicators: 23,
    updatedRules: 15,
    confidence: 'high',
    lastUpdate: '2025-09-15T10:00:00Z'
  }
});

// Mock Audit Data
export const generateMockAuditData = () => ({
  recentLogs: [
    {
      id: 'audit-001',
      timestamp: '2025-09-15T10:30:00Z',
      user: 'admin@company.com',
      action: 'LOGIN',
      resource: 'Dashboard',
      ip: '192.168.1.100',
      success: true
    },
    {
      id: 'audit-002',
      timestamp: '2025-09-15T10:25:00Z',
      user: 'analyst@company.com',
      action: 'VIEW_THREAT',
      resource: 'TH-2025-001',
      ip: '192.168.1.101',
      success: true
    },
    {
      id: 'audit-003',
      timestamp: '2025-09-15T10:20:00Z',
      user: 'operator@company.com',
      action: 'UPDATE_THREAT',
      resource: 'TH-2025-003',
      ip: '192.168.1.102',
      success: true
    }
  ],
  stats: {
    totalLogs: 15678,
    todayLogs: 234,
    failedLogins: 12,
    successfulLogins: 89
  }
});

// Mock Settings Data
export const generateMockSettings = () => ({
  notifications: {
    emailAlerts: true,
    slackIntegration: true,
    smsAlerts: false,
    threatLevels: ['critical', 'high']
  },
  thresholds: {
    criticalThreshold: 90,
    highThreshold: 70,
    mediumThreshold: 50
  },
  integrations: {
    splunk: { enabled: true, url: 'https://splunk.company.com' },
    sentinel: { enabled: true, url: 'https://portal.azure.com' },
    slack: { enabled: true, webhook: 'https://hooks.slack.com/...' }
  }
});