"use client"

import { Voice } from "@/lib/types/tts"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Check, Mic, Target, Sparkles } from "lucide-react"
import { cn } from "@/lib/utils"

interface VoiceCardProps {
  voice: Voice
  isSelected: boolean
  onSelect: (voiceId: number) => void
}

export function VoiceCard({ voice, isSelected, onSelect }: VoiceCardProps) {
  return (
    <Card
      className={cn(
        "cursor-pointer transition-all hover:shadow-lg hover:scale-[1.02] relative overflow-hidden",
        isSelected && "ring-2 ring-primary shadow-lg"
      )}
      onClick={() => onSelect(voice.id)}
    >
      {isSelected && (
        <div className="absolute top-0 right-0 w-0 h-0 border-t-[40px] border-r-[40px] border-t-primary border-r-transparent">
          <Check className="absolute -top-9 -right-9 h-4 w-4 text-primary-foreground" />
        </div>
      )}
      
      <CardContent className="p-4">
        <div className="flex items-start gap-3">
          {/* Icon */}
          <div className={cn(
            "flex h-12 w-12 items-center justify-center rounded-full relative",
            voice.is_cloned 
              ? "bg-gradient-to-br from-purple-100 to-pink-100 text-purple-600" 
              : "bg-gradient-to-br from-blue-100 to-cyan-100 text-blue-600"
          )}>
            {voice.is_cloned ? (
              <>
                <Target className="h-6 w-6" />
                <Sparkles className="absolute -top-1 -right-1 h-3 w-3 text-purple-500" />
              </>
            ) : (
              <Mic className="h-6 w-6" />
            )}
          </div>

          {/* Content */}
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-1">
              <h4 className={cn(
                "font-semibold truncate",
                isSelected && "text-primary"
              )}>
                {voice.name}
              </h4>
              {voice.is_cloned && (
                <Badge variant="secondary" className="text-xs bg-purple-100 text-purple-700">
                  Cloned
                </Badge>
              )}
            </div>
            <p className="text-xs text-muted-foreground line-clamp-2 mb-2">
              {voice.description}
            </p>
            <div className="flex items-center gap-2">
              <Badge variant="outline" className="text-xs capitalize">
                {voice.category}
              </Badge>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

interface VoiceGridProps {
  voices: Voice[]
  selectedVoiceId: number | null
  onVoiceSelect: (voiceId: number) => void
  isLoading?: boolean
}

export function VoiceGrid({ voices, selectedVoiceId, onVoiceSelect, isLoading }: VoiceGridProps) {
  if (isLoading) {
    return (
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {[1, 2, 3, 4, 5, 6].map((i) => (
          <Card key={i} className="animate-pulse">
            <CardContent className="p-4">
              <div className="flex items-start gap-3">
                <div className="h-10 w-10 rounded-full bg-muted" />
                <div className="flex-1 space-y-2">
                  <div className="h-4 w-24 bg-muted rounded" />
                  <div className="h-3 w-full bg-muted rounded" />
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    )
  }

  if (!Array.isArray(voices) || voices.length === 0) {
    return (
      <div className="text-center py-12">
        <Mic className="h-12 w-12 mx-auto text-muted-foreground mb-3" />
        <p className="text-muted-foreground">No voices available</p>
      </div>
    )
  }

  return (
    <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
      {voices.map((voice) => (
        <VoiceCard
          key={voice.id}
          voice={voice}
          isSelected={voice.id === selectedVoiceId}
          onSelect={onVoiceSelect}
        />
      ))}
    </div>
  )
}
