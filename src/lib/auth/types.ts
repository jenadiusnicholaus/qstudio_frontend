export interface User {
  id: string
  email: string
  first_name: string
  last_name: string
  profile: {
    avatar?: string
    bio?: string
    phone?: string
    credits: number
    subscription_tier: string
    subscription_status: string
  }
  date_joined: string
  last_login?: string
  is_active: boolean
}

export interface AuthTokens {
  access: string
  refresh: string
}

export interface LoginRequest {
  email: string
  password: string
}

export interface LoginResponse {
  access: string
  refresh: string
  user: User
}

export interface RegisterRequest {
  email: string
  first_name: string
  last_name: string
  password: string
  password_confirm: string
}

export interface RegisterResponse {
  message: string
  user: User
}

export interface AuthError {
  message: string
  errors?: Record<string, string[]>
}