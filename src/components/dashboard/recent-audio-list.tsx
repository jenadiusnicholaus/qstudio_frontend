import { AudioGeneration } from '@/lib/types/dashboard'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { CustomAudioPlayer } from '@/components/ui/custom-audio-player'
import { dashboardService } from '@/lib/api/dashboard'
import { API_ENDPOINTS } from '@/lib/constants/api'

interface RecentAudioListProps {
  audioFiles: AudioGeneration[]
}

export function RecentAudioList({ audioFiles }: RecentAudioListProps) {
  if (audioFiles.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-muted-foreground italic">
          No audio files generated yet
        </p>
      </div>
    )
  }

  return (
    <div className="space-y-2">
      {audioFiles.map((audio) => (
        <Card key={audio.id} className="hover:bg-muted/50 transition-colors">
          <CardContent className="p-3">
            <div className="space-y-2">
              {/* Header with voice name and metadata */}
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2 min-w-0">
                  <h4 className="font-semibold text-sm truncate">{audio.voice.name}</h4>
                  {audio.voice.is_cloned && (
                    <Badge variant="secondary" className="text-[10px] px-1.5 py-0 h-4 shrink-0">
                      Cloned
                    </Badge>
                  )}
                </div>
                <div className="flex items-center gap-2 text-[10px] text-muted-foreground shrink-0">
                  <span className="hidden sm:inline">
                    {new Date(audio.created_at).toLocaleDateString('en-US', {
                      month: 'short',
                      day: 'numeric',
                      year: 'numeric'
                    })}
                  </span>
                  <Badge variant="outline" className="text-[10px] px-1.5 py-0 h-4">
                    {dashboardService.formatFileSize(audio.file_size)}
                  </Badge>
                </div>
              </div>
              
              {/* Text preview */}
              <p className="text-xs text-muted-foreground line-clamp-1">
                {audio.text}
              </p>
              
              {/* Audio player */}
              <CustomAudioPlayer src={audio.audio_file} className="bg-transparent" />
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
