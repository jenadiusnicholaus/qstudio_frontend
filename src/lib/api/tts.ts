import { apiClient } from './client'
import { API_ENDPOINTS } from '../constants/api'
import type { Voice, VoicesResponse, TTSRequest, TTSResponse, AudioHistoryResponse } from '../types/tts'

export const ttsService = {
  /**
   * Get all available voices
   * @returns Promise with list of voices
   */
  getVoices: async (): Promise<Voice[]> => {
    const response = await apiClient.get<VoicesResponse>(API_ENDPOINTS.VOICES)
    return response.data.results
  },

  /**
   * Generate text-to-speech audio
   * @param text - Text to convert to speech (max 5000 characters)
   * @param voiceId - Optional voice ID to use
   * @returns Promise with generated audio data
   */
  generateAudio: async (text: string, voiceId?: number): Promise<TTSResponse> => {
    const payload: TTSRequest = { text }
    if (voiceId) {
      payload.voice_id = voiceId
    }

    const response = await apiClient.post<TTSResponse>(
      API_ENDPOINTS.TEXT_TO_SPEECH,
      payload
    )
    return response.data
  },

  /**
   * Estimate credits required for text generation
   * @param text - Text to estimate credits for
   * @param voice - Voice object to use for calculation
   * @returns Estimated credits
   */
  estimateCredits: (text: string, voice?: Voice): number => {
    const characterCount = text.length
    const multiplier = voice?.is_cloned ? 2.0 : 1.0
    return Math.ceil(characterCount * multiplier)
  },

  /**
   * Get audio file URL
   * @param audioFile - Audio file path from API (e.g., "/media/audio/file.mp3")
   * @returns Full URL to audio file
   */
  getAudioUrl: (audioFile: string): string => {
    console.log('🎵 getAudioUrl called with:', audioFile)
    
    // In development, proxy audio files through Next.js to avoid CORS issues
    // In production, serve directly from backend
    const isDevelopment = process.env.NODE_ENV === 'development'
    
    if (isDevelopment) {
      // Extract the path after /media/
      // audioFile format: "/media/audio/filename.mp3" or "media/audio/filename.mp3"
      const cleanPath = audioFile.startsWith('/media/') 
        ? audioFile.substring('/media/'.length) 
        : audioFile.replace('media/', '')
      const url = `/api/audio/${cleanPath}`
      console.log('🎵 Development audio URL:', url)
      return url
    }
    
    // Production: serve directly from backend
    const backendBaseUrl = process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:8080/api/v1'
    const baseUrl = backendBaseUrl.split('/api/v1')[0]
    const path = audioFile.startsWith('/') ? audioFile : `/${audioFile}`
    const url = `${baseUrl}${path}`
    console.log('🎵 Production audio URL:', url)
    return url
  },

  /**
   * Get audio generation history
   * @returns Promise with audio history data
   */
  getAudioHistory: async (): Promise<AudioHistoryResponse> => {
    const response = await apiClient.get<AudioHistoryResponse>(API_ENDPOINTS.AUDIO_HISTORY)
    return response.data
  },
}
