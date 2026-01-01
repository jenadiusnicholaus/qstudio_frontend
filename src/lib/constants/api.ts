// API endpoint constants from environment variables

export const API_ENDPOINTS = {
  // Base URLs
  API_BASE_URL: process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:8080/api/v1',
  APP_URL: process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000',

  // Authentication endpoints
  LOGIN: process.env.NEXT_PUBLIC_LOGIN_ENDPOINT || '/auth/login/',
  REGISTER: process.env.NEXT_PUBLIC_REGISTER_ENDPOINT || '/auth/register/',
  REFRESH_TOKEN: process.env.NEXT_PUBLIC_REFRESH_TOKEN_ENDPOINT || '/auth/token/refresh/',
  LOGOUT: process.env.NEXT_PUBLIC_LOGOUT_ENDPOINT || '/auth/logout/',
  PROFILE: process.env.NEXT_PUBLIC_PROFILE_ENDPOINT || '/auth/profile/',
  CHANGE_PASSWORD: process.env.NEXT_PUBLIC_CHANGE_PASSWORD_ENDPOINT || '/auth/change-password/',

  // Dashboard endpoint
  DASHBOARD: '/dashboard/',

  // Voice API endpoints
  VOICES: process.env.NEXT_PUBLIC_VOICES_ENDPOINT || '/voices/',
  TEXT_TO_SPEECH: process.env.NEXT_PUBLIC_TEXT_TO_SPEECH_ENDPOINT || '/text-to-speech/',
  AUDIO_HISTORY: process.env.NEXT_PUBLIC_AUDIO_HISTORY_ENDPOINT || '/audio/',
  VOICE_GENERATION: process.env.NEXT_PUBLIC_VOICE_GENERATION_ENDPOINT || '/voice-generation/',
  VOICE_CLONING: process.env.NEXT_PUBLIC_VOICE_CLONING_ENDPOINT || '/voice-cloning/',
  PROJECTS: process.env.NEXT_PUBLIC_PROJECTS_ENDPOINT || '/projects/',
} as const

export default API_ENDPOINTS