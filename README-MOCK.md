# 🎭 CTP Mock Frontend

A **complete replica** of the Cyber Threat Platform frontend using **mock data** for demonstration purposes.

## Overview

This mock frontend is an identical copy of the main CTP frontend but uses simulated data instead of connecting to the real backend APIs. Perfect for:

- **Demonstrations** - Show the UI without needing the full backend stack
- **Development** - Frontend development without backend dependencies  
- **Testing** - UI testing with predictable mock data
- **Training** - User training on a safe environment

## Key Features

### 🎨 **Visual Indicators**
- **Mock Mode Badge** - Clear indicator in top-right corner
- **Sample Data Labels** - Charts and components show "Sample Data"
- **Console Logging** - All mock API calls logged for debugging

### 📊 **Realistic Mock Data**
- **Threat Detection** - Realistic cybersecurity threat scenarios
- **Network Analytics** - Simulated network traffic and metrics
- **SIEM Integration** - Mock SIEM system connections and events
- **Job Management** - Sample background jobs with progress
- **Dashboard Metrics** - Live-updating mock statistics

### ⚡ **Real-time Simulation**
- **WebSocket Simulation** - Fake real-time updates every 10-30 seconds
- **Progress Tracking** - Mock jobs show realistic progress updates
- **Live Metrics** - Dashboard counters update automatically

## Quick Start

### 1. Install Dependencies
```bash
cd mock-frontend
npm install
```

### 2. Start Mock Frontend
```bash
npm run dev
```

The mock frontend will start on **http://localhost:3001** (different port from main frontend)

### 3. Login (Mock Authentication)
- **Email**: Any email (e.g., `admin@cyberplatform.com`)
- **Password**: Any password
- Mock authentication always succeeds

## Architecture

### Mock Services
All real API services are replaced with mock equivalents:

```
src/services/
├── mockApiClient.ts          # Simulates network delays and responses
├── mockData.ts               # Realistic cybersecurity mock data
├── mockThreatDetectionService.ts
├── mockDashboardService.ts
├── mockJobManagementService.ts
├── mockNetworkAnalyticsService.ts
├── mockSiemIntegrationService.ts
├── mockAuthService.ts
└── mockServices.ts           # Service registry
```

### Configuration
- **Port**: 3001 (vs 3000 for main frontend)
- **Environment**: Mock mode indicators
- **API Proxy**: Disabled (uses mock services)
- **WebSocket**: Simulated with mock events

## Running Both Versions

### Side-by-Side Comparison
```bash
# Terminal 1: Main Frontend (integrated)
cd frontend
npm run dev      # Runs on localhost:3000

# Terminal 2: Mock Frontend  
cd mock-frontend
npm run dev      # Runs on localhost:3001
```

### Backend Requirements
- **Main Frontend**: Requires full backend stack running
- **Mock Frontend**: **No backend needed** - completely self-contained

## Mock Data Details

### Threat Detection
- 6 realistic threat scenarios (Critical, High, Medium severity)
- Network intrusion, malware, brute force, data exfiltration examples
- Affected systems, indicators, and mitigation recommendations

### Network Analytics  
- 24-hour bandwidth charts with realistic patterns
- Top traffic sources with geolocation
- Protocol analysis and traffic anomalies

### SIEM Integration
- 3 mock SIEM systems (Splunk, QRadar, Sentinel)
- Connection status simulation
- Event correlation and categorization

### Job Management
- Background job types: Analysis, Deployment, Maintenance
- Progress tracking with realistic completion times
- Job logs and error simulation

## Development

### Adding New Mock Data
1. Update `src/services/mockData.ts` with new scenarios
2. Extend relevant mock service classes
3. Test with realistic cybersecurity contexts

### Customizing Mock Behavior
- **Response Delays**: Configure in `mockApiClient.ts`
- **Error Simulation**: Adjust error rates for testing
- **Real-time Updates**: Modify intervals in `mockServices.ts`

### Visual Indicators
Mock mode styling in `src/styles/mock.css`:
- Animated "MOCK DATA MODE" badge
- Sample data overlays on charts
- Mock loading states

## Comparison: Mock vs Real

| Feature | Mock Frontend | Real Frontend |
|---------|---------------|---------------|
| **Port** | 3001 | 3000 |
| **Backend** | None needed | Full stack required |
| **Data** | Simulated | Live/Real |
| **Real-time** | Simulated | WebSocket |
| **Authentication** | Always succeeds | Real validation |
| **Performance** | Fast (no network) | Network dependent |
| **Use Case** | Demo/Training | Production |

Perfect for frontend development while backend is under development or for demonstrations where you need guaranteed uptime and predictable data! 🚀