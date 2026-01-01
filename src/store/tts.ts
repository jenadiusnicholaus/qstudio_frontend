import { create } from 'zustand'
import { ttsService } from '@/lib/api/tts'
import type { Voice, TTSResponse, AudioHistoryItem } from '@/lib/types/tts'

interface TTSState {
  // Voices
  voices: Voice[]
  selectedVoiceId: number | null
  isLoadingVoices: boolean
  voicesError: string | null

  // Audio generation
  text: string
  isGenerating: boolean
  generationError: string | null
  generatedAudio: TTSResponse | null

  // Audio history
  audioHistory: AudioHistoryItem[]
  isLoadingHistory: boolean
  historyError: string | null

  // Credits (from auth store or API)
  userCredits: number

  // Actions
  fetchVoices: () => Promise<void>
  setSelectedVoice: (voiceId: number) => void
  setText: (text: string) => void
  generateAudio: () => Promise<void>
  clearGeneratedAudio: () => void
  clearError: () => void
  setUserCredits: (credits: number) => void
  estimateCredits: () => number
  fetchAudioHistory: () => Promise<void>
}

export const useTTSStore = create<TTSState>((set, get) => ({
  // Initial state
  voices: [],
  selectedVoiceId: null,
  isLoadingVoices: false,
  voicesError: null,

  text: '',
  isGenerating: false,
  generationError: null,
  generatedAudio: null,

  audioHistory: [],
  isLoadingHistory: false,
  historyError: null,

  userCredits: 0,

  // Fetch available voices
  fetchVoices: async () => {
    set({ isLoadingVoices: true, voicesError: null })
    
    try {
      const voices = await ttsService.getVoices()
      const currentSelectedId = get().selectedVoiceId
      
      set({ 
        voices, 
        isLoadingVoices: false,
        // Set first voice as default only if no voice is currently selected
        selectedVoiceId: currentSelectedId || (voices.length > 0 ? voices[0].id : null)
      })
    } catch (error) {
      set({ 
        voicesError: error instanceof Error ? error.message : 'Failed to load voices',
        isLoadingVoices: false 
      })
    }
  },

  // Set selected voice
  setSelectedVoice: (voiceId: number) => {
    set({ selectedVoiceId: voiceId })
  },

  // Set text
  setText: (text: string) => {
    set({ text: text.slice(0, 5000) }) // Enforce 5000 char limit
  },

  // Generate audio
  generateAudio: async () => {
    const { text, selectedVoiceId, voices, userCredits } = get()
    
    if (!text.trim()) {
      set({ generationError: 'Please enter text to convert' })
      return
    }

    // Check credits
    const selectedVoice = voices.find(v => v.id === selectedVoiceId)
    const estimatedCredits = ttsService.estimateCredits(text, selectedVoice)
    
    if (estimatedCredits > userCredits) {
      set({ 
        generationError: `Insufficient credits. Need ${estimatedCredits}, have ${userCredits}` 
      })
      return
    }

    set({ isGenerating: true, generationError: null, generatedAudio: null })
    
    try {
      const result = await ttsService.generateAudio(text, selectedVoiceId || undefined)
      set({ 
        generatedAudio: result,
        isGenerating: false,
        userCredits: result.credits_remaining,
        text: '' // Clear text after successful generation
      })
      // Refresh audio history after successful generation
      get().fetchAudioHistory()
    } catch (error: any) {
      const errorMessage = error.response?.data?.error || 
                          error.message || 
                          'Failed to generate audio'
      
      // Handle insufficient credits error
      if (error.response?.status === 402) {
        const data = error.response.data
        set({ 
          generationError: `Insufficient credits. Need ${data.required_credits}, have ${data.available_credits}`
        })
      } else {
        set({ generationError: errorMessage })
      }
      set({ isGenerating: false })
    }
  },

  // Clear generated audio
  clearGeneratedAudio: () => {
    set({ generatedAudio: null })
  },

  // Clear errors
  clearError: () => {
    set({ generationError: null, voicesError: null })
  },

  // Set user credits
  setUserCredits: (credits: number) => {
    set({ userCredits: credits })
  },

  // Estimate credits for current text
  estimateCredits: (): number => {
    const { text, selectedVoiceId, voices } = get()
    if (!text) return 0
    
    const selectedVoice = voices.find(v => v.id === selectedVoiceId)
    return ttsService.estimateCredits(text, selectedVoice)
  },

  // Fetch audio history
  fetchAudioHistory: async () => {
    set({ isLoadingHistory: true, historyError: null })
    
    try {
      const response = await ttsService.getAudioHistory()
      set({ 
        audioHistory: response.results,
        isLoadingHistory: false 
      })
    } catch (error) {
      set({ 
        historyError: error instanceof Error ? error.message : 'Failed to load audio history',
        isLoadingHistory: false 
      })
    }
  },
}))
