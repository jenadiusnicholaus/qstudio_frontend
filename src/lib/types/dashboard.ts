export interface Voice {
  id: number
  voice_id: string
  name: string
  category: string
  is_cloned: boolean
}

export interface AudioGeneration {
  id: number
  text: string
  voice: Voice
  audio_file: string
  file_size: number
  created_at: string
}

export interface DashboardStats {
  total_audio: number
  total_voices: number
  cloned_voices: number
  total_size: string
  recent_audio: AudioGeneration[]
}
