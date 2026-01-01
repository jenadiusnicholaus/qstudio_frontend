import { create } from 'zustand'
import { dashboardService } from '@/lib/api/dashboard'
import type { DashboardStats } from '@/lib/types/dashboard'

interface DashboardState {
  stats: DashboardStats | null
  isLoading: boolean
  error: string | null
  lastFetched: number | null
  
  // Actions
  fetchDashboard: () => Promise<void>
  refreshDashboard: () => Promise<void>
  clearError: () => void
}

export const useDashboardStore = create<DashboardState>((set, get) => ({
  stats: null,
  isLoading: false,
  error: null,
  lastFetched: null,

  fetchDashboard: async () => {
    const { lastFetched } = get()
    
    // Cache for 30 seconds
    if (lastFetched && Date.now() - lastFetched < 30000) {
      return
    }

    set({ isLoading: true, error: null })
    
    try {
      const data = await dashboardService.getDashboardStats()
      set({ 
        stats: data, 
        isLoading: false, 
        lastFetched: Date.now() 
      })
    } catch (error) {
      set({ 
        error: error instanceof Error ? error.message : 'Failed to load dashboard',
        isLoading: false 
      })
    }
  },

  refreshDashboard: async () => {
    set({ lastFetched: null })
    await get().fetchDashboard()
  },

  clearError: () => set({ error: null })
}))
