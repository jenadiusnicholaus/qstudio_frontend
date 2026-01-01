import axios, { AxiosResponse, AxiosError, InternalAxiosRequestConfig } from 'axios'
import { TokenStorage } from '../auth/storage'
import { API_ENDPOINTS } from '../constants/api'
import type { AuthTokens } from '../auth/types'

// Create axios instance - Use proxy to avoid CORS issues
const apiClient = axios.create({
  baseURL: '/api/proxy',
  timeout: 30000,
  headers: {
    'Content-Type': 'application/json',
    'Accept': 'application/json',
  },
  withCredentials: false,
})

// Track if we're currently refreshing to prevent multiple refresh attempts
let isRefreshing = false
let failedQueue: Array<{
  resolve: (value: string) => void
  reject: (error: unknown) => void
}> = []

const processQueue = (error: unknown, token: string | null = null) => {
  failedQueue.forEach(({ resolve, reject }) => {
    if (error) {
      reject(error)
    } else {
      resolve(token!)
    }
  })
  failedQueue = []
}

// Request interceptor to add auth token
apiClient.interceptors.request.use(
  (config: InternalAxiosRequestConfig) => {
    const token = TokenStorage.getAccessToken()
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }
    
    // Debug logging in development
    if (process.env.NODE_ENV === 'development') {
      console.log('API Request:', {
        method: config.method?.toUpperCase(),
        url: config.url,
        baseURL: config.baseURL,
        fullURL: `${config.baseURL}${config.url}`
      })
    }
    
    return config
  },
  (error) => {
    return Promise.reject(error)
  }
)

// Response interceptor to handle token refresh
apiClient.interceptors.response.use(
  (response: AxiosResponse) => {
    return response
  },
  async (error: AxiosError) => {
    const originalRequest = error.config as InternalAxiosRequestConfig & { _retry?: boolean }

    // If error is 401 and we haven't already tried to refresh
    if (error.response?.status === 401 && !originalRequest._retry) {
      if (isRefreshing) {
        // If already refreshing, queue this request
        return new Promise((resolve, reject) => {
          failedQueue.push({ resolve, reject })
        }).then((token) => {
          originalRequest.headers.Authorization = `Bearer ${token}`
          return apiClient(originalRequest)
        }).catch((err) => {
          return Promise.reject(err)
        })
      }

      originalRequest._retry = true
      isRefreshing = true

      const refreshToken = TokenStorage.getRefreshToken()

      if (!refreshToken) {
        // No refresh token, clear auth and let middleware handle redirect
        TokenStorage.clearAll()
        return Promise.reject(error)
      }

      try {
        // Attempt to refresh token
        const response = await axios.post(`${API_ENDPOINTS.API_BASE_URL}${API_ENDPOINTS.REFRESH_TOKEN}`, {
          refresh: refreshToken
        })

        const { access, refresh: newRefresh } = response.data as AuthTokens
        
        // Store new tokens
        TokenStorage.setAccessToken(access)
        if (newRefresh) {
          TokenStorage.setRefreshToken(newRefresh)
        }

        // Process the queue
        processQueue(null, access)
        
        // Retry original request
        originalRequest.headers.Authorization = `Bearer ${access}`
        return apiClient(originalRequest)

      } catch (refreshError) {
        // Refresh failed, clear auth and let middleware handle redirect
        processQueue(refreshError, null)
        TokenStorage.clearAll()
        return Promise.reject(refreshError)
      } finally {
        isRefreshing = false
      }
    }

    return Promise.reject(error)
  }
)

// Log API configuration in development
if (process.env.NODE_ENV === 'development') {
  console.log('API Client Configuration:', {
    baseURL: '/api/proxy',
    backendURL: API_ENDPOINTS.API_BASE_URL,
    timeout: 30000,
  })
}

export { apiClient }
export default apiClient