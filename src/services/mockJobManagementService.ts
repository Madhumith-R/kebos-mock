// Mock Job Management Service
import { generateMockJobs } from './mockData';
import { createMockResponse } from './mockApiClient';
import { ApiResponse } from '@/types';

export interface Job {
  id: string;
  name: string;
  status: 'completed' | 'running' | 'pending' | 'failed';
  progress: number;
  startTime: string | null;
  duration: string | null;
  type: string;
  result?: any;
  error?: string;
}

export class MockJobManagementService {
  private jobs: Job[] = generateMockJobs();

  async getJobs(): Promise<ApiResponse<Job[]>> {
    await new Promise(resolve => setTimeout(resolve, 200));
    return createMockResponse(this.jobs);
  }

  async getJobById(id: string): Promise<ApiResponse<Job>> {
    await new Promise(resolve => setTimeout(resolve, 150));
    
    const job = this.jobs.find(j => j.id === id);
    if (!job) {
      throw new Error('Job not found');
    }

    return createMockResponse(job);
  }

  async createJob(jobData: Partial<Job>): Promise<ApiResponse<Job>> {
    await new Promise(resolve => setTimeout(resolve, 300));
    
    const newJob: Job = {
      id: `job-${Date.now()}`,
      name: jobData.name || 'New Job',
      status: 'pending',
      progress: 0,
      startTime: null,
      duration: null,
      type: jobData.type || 'general'
    };

    this.jobs.unshift(newJob);
    
    // Simulate job starting after creation
    setTimeout(() => {
      newJob.status = 'running';
      newJob.startTime = new Date().toISOString();
      this.simulateJobProgress(newJob.id);
    }, 1000);

    return createMockResponse(newJob);
  }

  async cancelJob(id: string): Promise<ApiResponse<Job>> {
    await new Promise(resolve => setTimeout(resolve, 200));
    
    const job = this.jobs.find(j => j.id === id);
    if (!job) {
      throw new Error('Job not found');
    }

    if (job.status === 'running') {
      job.status = 'failed';
      job.error = 'Job cancelled by user';
    }

    return createMockResponse(job);
  }

  async getJobLogs(id: string): Promise<ApiResponse<string[]>> {
    await new Promise(resolve => setTimeout(resolve, 300));
    
    const mockLogs = [
      `[${new Date().toISOString()}] Job ${id} initialized`,
      `[${new Date().toISOString()}] Loading configuration...`,
      `[${new Date().toISOString()}] Starting execution...`,
      `[${new Date().toISOString()}] Processing data...`,
      `[${new Date().toISOString()}] Generating results...`
    ];

    return createMockResponse(mockLogs);
  }

  private simulateJobProgress(jobId: string) {
    const job = this.jobs.find(j => j.id === jobId);
    if (!job || job.status !== 'running') return;

    const interval = setInterval(() => {
      if (job.progress < 100) {
        job.progress += Math.random() * 20;
        if (job.progress > 100) job.progress = 100;
      }

      if (job.progress >= 100) {
        job.status = 'completed';
        job.duration = `${Math.floor(Math.random() * 30 + 5)}m ${Math.floor(Math.random() * 60)}s`;
        clearInterval(interval);
      }
    }, 2000);
  }
}

export const mockJobManagementService = new MockJobManagementService();