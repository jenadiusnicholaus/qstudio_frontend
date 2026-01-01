import { create } from 'zustand'

import { apiClient } from '../lib/api/client'
import { TokenStorage } from '../lib/auth/storage'
import { API_ENDPOINTS } from '../lib/constants/api'
import type { 
  User, 
  LoginRequest, 
  LoginResponse, 
  RegisterRequest, 
  RegisterResponse, 
  AuthError 
} from '../lib/auth/types'

interface AuthState {
  // State
  user: User | null
  isAuthenticated: boolean
  isLoading: boolean
  error: AuthError | null

  // Actions
  login: (credentials: LoginRequest) => Promise<void>
  register: (userData: RegisterRequest) => Promise<void>
  logout: () => void
  clearError: () => void
  initializeAuth: () => Promise<void>
  updateUser: (userData: Partial<User>) => void
}

export const useAuthStore = create<AuthState>()(
  (set, get) => ({
      // Initial state
      user: null,
      isAuthenticated: false,
      isLoading: false,
      error: null,

      // Login action
      login: async (credentials: LoginRequest) => {
        set({ isLoading: true, error: null })
        
        try {
          const response = await apiClient.post<LoginResponse>(
            API_ENDPOINTS.LOGIN, 
            credentials
          )
          const { access, refresh, user } = response.data

          // Store tokens securely
          TokenStorage.setAccessToken(access)
          TokenStorage.setRefreshToken(refresh)
          TokenStorage.setUser(user)

          set({ 
            user, 
            isAuthenticated: true, 
            isLoading: false, 
            error: null 
          })

        } catch (error: unknown) {
          const authError: AuthError = {
            message: error instanceof Error ? error.message : 'Login failed',
            errors: undefined
          }
          
          set({ 
            user: null, 
            isAuthenticated: false, 
            isLoading: false, 
            error: authError 
          })
          
          throw authError
        }
      },

      // Register action
      register: async (userData: RegisterRequest): Promise<void> => {
        set({ isLoading: true, error: null })
        
        try {
          await apiClient.post<RegisterResponse>(
            API_ENDPOINTS.REGISTER, 
            userData
          )

          set({ 
            isLoading: false, 
            error: null 
          })

          // Note: Registration doesn't auto-login, user needs to login separately

        } catch (error: unknown) {
          const authError: AuthError = {
            message: error instanceof Error ? error.message : 'Registration failed',
            errors: undefined
          }
          
          set({ 
            isLoading: false, 
            error: authError 
          })
          
          throw authError
        }
      },

      // Logout action
      logout: () => {
        // Clear all tokens and user data from storage immediately
        TokenStorage.clearAll()
        
        // Clear any cached data from localStorage and sessionStorage
        if (typeof window !== 'undefined') {
          try {
            // Clear specific keys
            localStorage.removeItem('qstudio_user')
            localStorage.removeItem('qstudio_session')
            localStorage.removeItem('auth-storage')
            
            // Clear session storage
            sessionStorage.clear()
          } catch (error) {
            console.error('Error clearing storage:', error)
          }
        }
        
        // Reset auth state completely
        set({ 
          user: null, 
          isAuthenticated: false, 
          isLoading: false,
          error: null 
        })
      },

      // Clear error
      clearError: () => {
        set({ error: null })
      },

      // Initialize auth on app start
      initializeAuth: async () => {
        set({ isLoading: true })
        
        try {
          const user = TokenStorage.getUser()
          const accessToken = TokenStorage.getAccessToken()
          
          if (!user || !accessToken) {
            // No tokens found, user is not authenticated
            TokenStorage.clearAll()
            set({ 
              user: null, 
              isAuthenticated: false,
              isLoading: false,
              error: null
            })
            return
          }

          // Check if token is expired (basic check)
          try {
            const tokenParts = accessToken.split('.')
            if (tokenParts.length === 3) {
              const payload = JSON.parse(atob(tokenParts[1]))
              const currentTime = Math.floor(Date.now() / 1000)
              
              if (payload.exp && payload.exp < currentTime) {
                // Token is expired
                TokenStorage.clearAll()
                set({ 
                  user: null, 
                  isAuthenticated: false,
                  isLoading: false,
                  error: null
                })
                return
              }
            }
          } catch (tokenParseError) {
            // Invalid token format
            TokenStorage.clearAll()
            set({ 
              user: null, 
              isAuthenticated: false,
              isLoading: false,
              error: null
            })
            return
          }

          // Token appears valid, set authenticated state
          set({ 
            user, 
            isAuthenticated: true,
            isLoading: false,
            error: null
          })
          
        } catch (error) {
          // Handle any errors during initialization
          console.error('Auth initialization error:', error)
          TokenStorage.clearAll()
          set({ 
            user: null, 
            isAuthenticated: false,
            isLoading: false,
            error: null
          })
        }
      },

      // Update user data
      updateUser: (userData: Partial<User>) => {
        const currentUser = get().user
        if (currentUser) {
          const updatedUser = { ...currentUser, ...userData }
          TokenStorage.setUser(updatedUser)
          set({ user: updatedUser })
        }
      }
    })
)