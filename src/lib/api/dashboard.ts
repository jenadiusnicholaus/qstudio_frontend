import { apiClient } from './client'
import { API_ENDPOINTS } from '../constants/api'
import type { DashboardStats } from '../types/dashboard'

export const dashboardService = {
  /**
   * Fetch dashboard statistics
   * @returns Promise with dashboard data
   */
  getDashboardStats: async (): Promise<DashboardStats> => {
    const response = await apiClient.get<DashboardStats>(API_ENDPOINTS.DASHBOARD)
    return response.data
  },

  /**
   * Format file size to human readable format
   * @param bytes - File size in bytes
   * @returns Formatted string with units
   */
  formatFileSize: (bytes: number): string => {
    if (bytes >= 1024 * 1024 * 1024) {
      return `${(bytes / (1024 * 1024 * 1024)).toFixed(2)} GB`
    } else if (bytes >= 1024 * 1024) {
      return `${(bytes / (1024 * 1024)).toFixed(2)} MB`
    } else if (bytes >= 1024) {
      return `${(bytes / 1024).toFixed(2)} KB`
    }
    return `${bytes} B`
  }
}
