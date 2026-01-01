"use client"

import { useEffect, useMemo } from "react"
import { useTTSStore } from "@/store/tts"
import { useAuthStore } from "@/store/auth"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { VoicePicker } from "@/components/ui/voice-picker"
import { CustomAudioPlayer } from "@/components/ui/custom-audio-player"
import { Loader2, Sparkles, Volume2, Download, Coins } from "lucide-react"
import { ttsService } from "@/lib/api/tts"
import { API_ENDPOINTS } from "@/lib/constants/api"
import type { ElevenLabs } from "@elevenlabs/elevenlabs-js"

export default function SingleSpeakerPage() {
  const { user } = useAuthStore()
  const {
    voices,
    selectedVoiceId,
    isLoadingVoices,
    voicesError,
    text,
    isGenerating,
    generationError,
    generatedAudio,
    userCredits,
    audioHistory,
    isLoadingHistory,
    historyError,
    fetchVoices,
    fetchAudioHistory,
    setSelectedVoice,
    setText,
    generateAudio,
    clearGeneratedAudio,
    clearError,
    setUserCredits,
    estimateCredits,
  } = useTTSStore()

  useEffect(() => {
    fetchVoices()
    fetchAudioHistory()
  }, [fetchVoices, fetchAudioHistory])

  useEffect(() => {
    // Get user credits from profile
    if (user?.profile) {
      setUserCredits(user.profile.credits || 0)
    }
  }, [user, setUserCredits])

  // Convert our Voice type to ElevenLabs.Voice type for the VoicePicker component
  const elevenlabsVoices = useMemo<ElevenLabs.Voice[]>(() => {
    if (!Array.isArray(voices)) return []
    
    return voices.map((voice) => ({
      voiceId: voice.voice_id,
      name: voice.name,
      category: voice.category as any,
      labels: {
        accent: voice.is_cloned ? "custom" : "american",
        descriptive: voice.description.toLowerCase(),
        age: "middle_aged",
        gender: "neutral",
        language: "en",
        use_case: "conversational",
      },
      description: voice.description,
      previewUrl: undefined,
      availableForTiers: [],
      settings: undefined,
      sharing: undefined,
      highQualityBaseModelIds: [],
      safetyControl: undefined,
      voiceVerification: undefined,
    }))
  }, [voices])

  const handleVoiceChange = (voiceId: string) => {
    const voice = voices.find((v) => v.voice_id === voiceId)
    if (voice) {
      setSelectedVoice(voice.id)
    }
  }

  const handleGenerate = async () => {
    await generateAudio()
  }

  const estimatedCredits = estimateCredits()
  const selectedVoice = Array.isArray(voices) ? voices.find((v) => v.id === selectedVoiceId) : undefined
  const selectedVoiceId_string = selectedVoice?.voice_id
  const hasInsufficientCredits = estimatedCredits > userCredits

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold">Text to Speech</h2>
          <p className="text-sm text-muted-foreground">
            Convert your text to natural-sounding speech
          </p>
        </div>
        <Badge variant="outline" className="gap-2 px-4 py-2 text-base">
          <Coins className="h-4 w-4 text-yellow-500" />
          {userCredits.toLocaleString()} credits
        </Badge>
      </div>

      {/* Two Column Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column: Generation Form - Takes 2/3 width */}
        <div className="lg:col-span-2 space-y-3">
          {/* Error Display */}
          {(generationError || voicesError) && (
            <div className="p-3 rounded-md bg-destructive/10 border border-destructive/20">
              <div className="flex items-center justify-between">
                <p className="text-sm text-destructive">
                  {generationError || voicesError}
                </p>
                <Button variant="ghost" size="sm" onClick={clearError} className="h-6">
                  Dismiss
                </Button>
              </div>
            </div>
          )}

          {/* Voice Selection - Very Compact */}
          <div className="flex items-center gap-2 px-1">
            <label className="text-xs font-medium whitespace-nowrap flex items-center gap-1.5 text-muted-foreground">
              <Volume2 className="h-3.5 w-3.5" />
              Voice:
            </label>
            <div className="flex-1 max-w-xs">
              {isLoadingVoices ? (
                <div className="flex items-center gap-2 px-2 py-1.5 border rounded-md text-xs">
                  <Loader2 className="h-3 w-3 animate-spin" />
                  <span className="text-muted-foreground">Loading...</span>
                </div>
              ) : (
                <VoicePicker
                  voices={elevenlabsVoices}
                  value={selectedVoiceId_string}
                  onValueChange={handleVoiceChange}
                  placeholder="Select voice..."
                  className="w-full h-9 text-sm"
                />
              )}
            </div>
          </div>

          {/* Text Input - Maximum Space */}
          <Card className="flex-1">
            <CardHeader className="p-3 pb-2">
              <div className="flex items-center justify-between">
                <CardTitle className="flex items-center gap-1.5 text-sm font-medium">
                  <Sparkles className="h-3.5 w-3.5" />
                  Text
                </CardTitle>
                <span className="text-xs text-muted-foreground">
                  {text.length} / 5000
                </span>
              </div>
            </CardHeader>
            <CardContent className="p-3 pt-0 space-y-3">
              <Textarea
                value={text}
                onChange={(e) => setText(e.target.value)}
                placeholder="Type or paste your text here..."
                rows={20}
                maxLength={5000}
                disabled={isGenerating}
                className="resize-none text-sm"
              />

              {/* Credit Estimate */}
              {text && selectedVoice && (
                <div className="flex items-center justify-between p-2.5 rounded-md bg-muted">
                  <div className="space-y-0">
                    <p className="text-xs font-medium">Estimated Cost</p>
                    <p className="text-[10px] text-muted-foreground">
                      {text.length} chars × {selectedVoice.is_cloned ? "2.0" : "1.0"}x
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-xl font-bold">{estimatedCredits}</p>
                    <p className="text-[10px] text-muted-foreground">credits</p>
                  </div>
                </div>
              )}

              {/* Generate Button */}
              <Button
                onClick={handleGenerate}
                disabled={!text.trim() || !selectedVoiceId || isGenerating || hasInsufficientCredits}
                size="default"
                className="w-full"
              >
                {isGenerating ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Generating...
                  </>
                ) : (
                  <>
                    <Sparkles className="mr-2 h-4 w-4" />
                    Generate Speech
                  </>
                )}
              </Button>

              {hasInsufficientCredits && text && (
                <p className="text-xs text-destructive text-center">
                  Insufficient credits. Need {estimatedCredits}, have {userCredits}.
                </p>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Right Column: Audio History - Takes 1/3 width */}
        <div className="lg:col-span-1 space-y-6">
          <Card className="lg:sticky lg:top-6">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Volume2 className="h-5 w-5" />
                Recent Generations
              </CardTitle>
              <CardDescription>
                Your audio generation history
              </CardDescription>
            </CardHeader>
            <CardContent>
              {isLoadingHistory ? (
                <div className="flex items-center justify-center py-12">
                  <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
                </div>
              ) : historyError ? (
                <div className="text-center py-12">
                  <p className="text-sm text-destructive">{historyError}</p>
                </div>
              ) : audioHistory.length === 0 ? (
                <div className="text-center py-12">
                  <Volume2 className="h-12 w-12 mx-auto text-muted-foreground mb-3 opacity-50" />
                  <p className="text-sm text-muted-foreground">No audio generated yet</p>
                  <p className="text-xs text-muted-foreground mt-1">
                    Create your first generation to see it here
                  </p>
                </div>
              ) : (
                <div className="space-y-3 max-h-[calc(100vh-250px)] overflow-y-auto pr-2">
                  {audioHistory.map((item) => (
                    <Card key={item.id} className="hover:shadow-md transition-all duration-200">
                      <CardContent className="p-4 space-y-3">
                        <div className="flex items-start justify-between gap-3">
                          <div className="flex-1 min-w-0">
                            <p className="font-semibold text-sm mb-1">{item.voice_name}</p>
                            <p className="text-xs text-muted-foreground line-clamp-3">
                              {item.text}
                            </p>
                          </div>
                          <Badge variant="outline" className="text-xs whitespace-nowrap shrink-0">
                            {(item.file_size / 1024).toFixed(1)} KB
                          </Badge>
                        </div>

                        {/* Professional Audio Player */}
                        <div className="space-y-2">
                          <CustomAudioPlayer src={item.audio_file} />
                          
                          <div className="flex items-center justify-between text-xs text-muted-foreground">
                            <span>
                              {new Date(item.created_at).toLocaleDateString('en-US', {
                                month: 'short',
                                day: 'numeric',
                                year: 'numeric'
                              })}
                            </span>
                            <Button
                              variant="ghost"
                              size="sm"
                              asChild
                              className="h-7 text-xs hover:bg-primary/10"
                            >
                              <a 
                                href={`/api/audio/${item.audio_file.split('/media/')[1]}`}
                                download={`${item.voice_name}-${item.id}.mp3`}
                              >
                                <Download className="h-3.5 w-3.5 mr-1.5" />
                                Download
                              </a>
                            </Button>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
      </div>
    )

}