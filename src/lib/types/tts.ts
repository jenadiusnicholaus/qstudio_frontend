export interface Voice {
  id: number
  voice_id: string
  name: string
  description: string
  category: string
  is_cloned: boolean
  created_at: string
  updated_at: string
}

export interface VoicesResponse {
  count: number
  next: string | null
  previous: string | null
  results: Voice[]
}

export interface TTSRequest {
  text: string
  voice_id?: number
}

export interface TTSResponse {
  id: number
  text: string
  audio_file: string
  voice: number
  voice_name: string
  created_at: string
  file_size: number
  credits_used: number
  credits_remaining: number
}

export interface TTSError {
  error: string
  required_credits?: number
  available_credits?: number
  details?: {
    subscription_credits: number
    payg_credits: number
  }
}

export interface AudioHistoryItem {
  id: number
  text: string
  audio_file: string
  voice: number
  voice_name: string
  created_at: string
  file_size: number
}

export interface AudioHistoryResponse {
  count: number
  next: string | null
  previous: string | null
  results: AudioHistoryItem[]
}
