import Cookies from 'js-cookie'
import type { User } from './types'

const ACCESS_TOKEN_KEY = 'qstudio_access_token'
const REFRESH_TOKEN_KEY = 'qstudio_refresh_token'
const USER_KEY = 'qstudio_user'

export const TokenStorage = {
  // Access token (short-lived, stored in memory + httpOnly cookie in production)
  setAccessToken: (token: string) => {
    if (typeof window !== 'undefined') {
      // Store in memory for immediate use
      window.__QSTUDIO_ACCESS_TOKEN = token
      // Store in secure cookie
      Cookies.set(ACCESS_TOKEN_KEY, token, {
        expires: 1/24, // 1 hour
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'lax'
      })
    }
  },

  getAccessToken: (): string | null => {
    if (typeof window !== 'undefined') {
      // Try memory first
      const memoryToken = window.__QSTUDIO_ACCESS_TOKEN
      if (memoryToken) return memoryToken
      
      // Fallback to cookie
      return Cookies.get(ACCESS_TOKEN_KEY) || null
    }
    return null
  },

  removeAccessToken: () => {
    if (typeof window !== 'undefined') {
      delete window.__QSTUDIO_ACCESS_TOKEN
      Cookies.remove(ACCESS_TOKEN_KEY)
    }
  },

  // Refresh token (long-lived, stored in httpOnly cookie)
  setRefreshToken: (token: string) => {
    if (typeof window !== 'undefined') {
      Cookies.set(REFRESH_TOKEN_KEY, token, {
        expires: 30, // 30 days
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'lax',
        httpOnly: false // Note: js-cookie can't set httpOnly, this should be done server-side
      })
    }
  },

  getRefreshToken: (): string | null => {
    if (typeof window !== 'undefined') {
      return Cookies.get(REFRESH_TOKEN_KEY) || null
    }
    return null
  },

  removeRefreshToken: () => {
    if (typeof window !== 'undefined') {
      Cookies.remove(REFRESH_TOKEN_KEY)
    }
  },

  // User data (stored in localStorage)
  setUser: (user: User) => {
    if (typeof window !== 'undefined') {
      localStorage.setItem(USER_KEY, JSON.stringify(user))
    }
  },

  getUser: (): User | null => {
    if (typeof window !== 'undefined') {
      const userData = localStorage.getItem(USER_KEY)
      return userData ? JSON.parse(userData) : null
    }
    return null
  },

  removeUser: () => {
    if (typeof window !== 'undefined') {
      localStorage.removeItem(USER_KEY)
    }
  },

  // Clear all auth data
  clearAll: () => {
    // Clear tokens
    TokenStorage.removeAccessToken()
    TokenStorage.removeRefreshToken()
    TokenStorage.removeUser()
    
    // Clear memory storage
    if (typeof window !== 'undefined') {
      delete window.__QSTUDIO_ACCESS_TOKEN
      
      // Clear any additional storage keys
      const keysToRemove = [
        'qstudio_access_token',
        'qstudio_refresh_token', 
        'qstudio_user',
        'qstudio_session'
      ]
      
      keysToRemove.forEach(key => {
        localStorage.removeItem(key)
        Cookies.remove(key)
      })
    }
  }
}

// Extend window type for memory storage
declare global {
  interface Window {
    __QSTUDIO_ACCESS_TOKEN?: string
  }
}