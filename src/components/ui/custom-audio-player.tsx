"use client"

import { useState, useRef, useEffect } from "react"
import { Play, Pause, Volume2, VolumeX } from "lucide-react"
import { Button } from "./button"
import { Slider } from "./slider"
import { cn } from "@/lib/utils"

interface CustomAudioPlayerProps {
  src: string
  className?: string
}

export function CustomAudioPlayer({ src, className }: CustomAudioPlayerProps) {
  const audioRef = useRef<HTMLAudioElement>(null)
  const [isPlaying, setIsPlaying] = useState(false)
  const [currentTime, setCurrentTime] = useState(0)
  const [duration, setDuration] = useState(0)
  const [volume, setVolume] = useState(1)
  const [isMuted, setIsMuted] = useState(false)

  useEffect(() => {
    const audio = audioRef.current
    if (!audio) return

    const updateTime = () => setCurrentTime(audio.currentTime)
    const updateDuration = () => setDuration(audio.duration)
    const handleEnded = () => setIsPlaying(false)

    audio.addEventListener("timeupdate", updateTime)
    audio.addEventListener("loadedmetadata", updateDuration)
    audio.addEventListener("ended", handleEnded)

    return () => {
      audio.removeEventListener("timeupdate", updateTime)
      audio.removeEventListener("loadedmetadata", updateDuration)
      audio.removeEventListener("ended", handleEnded)
    }
  }, [])

  const togglePlay = () => {
    const audio = audioRef.current
    if (!audio) return

    if (isPlaying) {
      audio.pause()
    } else {
      audio.play()
    }
    setIsPlaying(!isPlaying)
  }

  const handleSeek = (value: number[]) => {
    const audio = audioRef.current
    if (!audio) return
    
    audio.currentTime = value[0]
    setCurrentTime(value[0])
  }

  const handleVolumeChange = (value: number[]) => {
    const audio = audioRef.current
    if (!audio) return
    
    const newVolume = value[0]
    audio.volume = newVolume
    setVolume(newVolume)
    setIsMuted(newVolume === 0)
  }

  const toggleMute = () => {
    const audio = audioRef.current
    if (!audio) return
    
    if (isMuted) {
      audio.volume = volume || 0.5
      setIsMuted(false)
    } else {
      audio.volume = 0
      setIsMuted(true)
    }
  }

  const formatTime = (time: number) => {
    if (!isFinite(time)) return "0:00"
    const minutes = Math.floor(time / 60)
    const seconds = Math.floor(time % 60)
    return `${minutes}:${seconds.toString().padStart(2, "0")}`
  }

  return (
    <div className={cn("flex items-center gap-2 px-2 py-1.5 rounded-md bg-muted/20", className)}>
      <audio ref={audioRef} src={src} preload="metadata" />
      
      {/* Play/Pause Button */}
      <Button
        size="icon"
        variant="ghost"
        onClick={togglePlay}
        className="h-6 w-6 shrink-0 rounded-full hover:bg-primary/10"
      >
        {isPlaying ? (
          <Pause className="h-3 w-3 fill-current" />
        ) : (
          <Play className="h-3 w-3 fill-current" />
        )}
      </Button>

      {/* Time Display */}
      <span className="text-[9px] text-muted-foreground font-mono shrink-0 w-8 text-center">
        {formatTime(currentTime)}
      </span>

      {/* Progress Bar - Compact */}
      <Slider
        value={[currentTime]}
        max={duration || 100}
        step={0.1}
        onValueChange={handleSeek}
        className="flex-1 h-1"
      />

      {/* Duration */}
      <span className="text-[9px] text-muted-foreground font-mono shrink-0 w-8 text-center">
        {formatTime(duration)}
      </span>

      {/* Volume Control - Aligned */}
      <div className="hidden sm:flex items-center gap-1.5 shrink-0 w-16">
        <Button
          size="icon"
          variant="ghost"
          onClick={toggleMute}
          className="h-5 w-5 hover:bg-primary/10"
        >
          {isMuted || volume === 0 ? (
            <VolumeX className="h-2.5 w-2.5" />
          ) : (
            <Volume2 className="h-2.5 w-2.5" />
          )}
        </Button>
        <Slider
          value={[isMuted ? 0 : volume]}
          max={1}
          step={0.01}
          onValueChange={handleVolumeChange}
          className="flex-1 h-1"
        />
      </div>
      
      {/* Mobile Volume Toggle */}
      <Button
        size="icon"
        variant="ghost"
        onClick={toggleMute}
        className="h-6 w-6 sm:hidden shrink-0 hover:bg-primary/10"
      >
        {isMuted || volume === 0 ? (
          <VolumeX className="h-3 w-3" />
        ) : (
          <Volume2 className="h-3 w-3" />
        )}
      </Button>
    </div>
  )
}
