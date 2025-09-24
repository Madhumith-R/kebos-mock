// Mock Auth Service
import { createMockResponse } from './mockApiClient';
import { ApiResponse } from '@/types';

export interface User {
  id: string;
  email: string;
  name: string;
  role: string;
  permissions: string[];
}

export interface LoginCredentials {
  email: string;
  password: string;
}

export class MockAuthService {
  private mockUser: User = {
    id: 'user-001',
    email: 'admin@cyberplatform.com',
    name: 'Security Administrator',
    role: 'admin',
    permissions: ['read', 'write', 'admin', 'threat_analysis', 'system_config']
  };

  async login(credentials: LoginCredentials): Promise<ApiResponse<{
    user: User;
    token: string;
    refreshToken: string;
  }>> {
    await new Promise(resolve => setTimeout(resolve, 800)); // Simulate auth delay
    
    console.log(`[Mock Auth] Login attempt for: ${credentials.email}`);
    
    // Mock authentication - always succeed for demo
    const token = `mock-jwt-token-${Date.now()}`;
    const refreshToken = `mock-refresh-token-${Date.now()}`;
    
    // Store token for mock session
    localStorage.setItem('auth_token', token);
    localStorage.setItem('user_data', JSON.stringify(this.mockUser));
    
    return createMockResponse({
      user: this.mockUser,
      token,
      refreshToken
    });
  }

  async logout(): Promise<ApiResponse<{ message: string }>> {
    await new Promise(resolve => setTimeout(resolve, 200));
    
    // Clear mock session
    localStorage.removeItem('auth_token');
    localStorage.removeItem('user_data');
    
    return createMockResponse({ message: 'Logged out successfully' });
  }

  async getCurrentUser(): Promise<ApiResponse<User>> {
    await new Promise(resolve => setTimeout(resolve, 300));
    
    // Check if we have a mock session
    const userData = localStorage.getItem('user_data');
    if (userData) {
      return createMockResponse(JSON.parse(userData));
    }
    
    throw new Error('Not authenticated');
  }

  async refreshToken(): Promise<ApiResponse<{ token: string; refreshToken: string }>> {
    await new Promise(resolve => setTimeout(resolve, 400));
    
    const newToken = `mock-jwt-token-${Date.now()}`;
    const newRefreshToken = `mock-refresh-token-${Date.now()}`;
    
    localStorage.setItem('auth_token', newToken);
    
    return createMockResponse({
      token: newToken,
      refreshToken: newRefreshToken
    });
  }

  async updateProfile(updates: Partial<User>): Promise<ApiResponse<User>> {
    await new Promise(resolve => setTimeout(resolve, 500));
    
    console.log(`[Mock Auth] Updating profile:`, updates);
    
    // Update mock user data
    const updatedUser = { ...this.mockUser, ...updates };
    localStorage.setItem('user_data', JSON.stringify(updatedUser));
    
    return createMockResponse(updatedUser);
  }

  async changePassword(oldPassword: string, newPassword: string): Promise<ApiResponse<{ message: string }>> {
    await new Promise(resolve => setTimeout(resolve, 600));
    
    console.log(`[Mock Auth] Password change request for user: ${this.mockUser.email}`, { oldPassword: '***', newPassword: '***' });
    
    // Suppress unused parameter warnings
    console.log('Parameters received:', { oldPassword: !!oldPassword, newPassword: !!newPassword });
    
    // Always succeed for demo
    return createMockResponse({ message: 'Password changed successfully' });
  }

  isAuthenticated(): boolean {
    return !!localStorage.getItem('auth_token');
  }
}

export const mockAuthService = new MockAuthService();