"use client"

import { useEffect } from 'react'
import { useDashboardStore } from '@/store/dashboard'
import { StatCard } from '@/components/dashboard/stat-card'
import { RecentAudioList } from '@/components/dashboard/recent-audio-list'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Mic, Volume2, Target, HardDrive, RefreshCw } from 'lucide-react'
import { Skeleton } from '@/components/ui/skeleton'

export default function DashboardPage() {
  const { stats, isLoading, error, fetchDashboard, refreshDashboard, clearError } = useDashboardStore()

  useEffect(() => {
    fetchDashboard()
  }, [fetchDashboard])

  if (isLoading && !stats) {
    return <DashboardSkeleton />
  }

  if (error) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <Card className="max-w-md w-full">
          <CardContent className="pt-6">
            <div className="text-center space-y-4">
              <p className="text-destructive">{error}</p>
              <Button onClick={() => {
                clearError()
                refreshDashboard()
              }}>
                <RefreshCw className="mr-2 h-4 w-4" />
                Retry
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    )
  }

  if (!stats) return null

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
          <p className="text-muted-foreground">
            Overview of your audio generation activity
          </p>
        </div>
        <Button
          variant="outline"
          onClick={refreshDashboard}
          disabled={isLoading}
        >
          <RefreshCw className={`mr-2 h-4 w-4 ${isLoading ? 'animate-spin' : ''}`} />
          Refresh
        </Button>
      </div>

      {/* Statistics Grid */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <StatCard
          title="Total Audio Files"
          value={stats.total_audio}
          icon={Volume2}
          description="Audio generations"
        />
        <StatCard
          title="Available Voices"
          value={stats.total_voices}
          icon={Mic}
          description="Default + Cloned"
        />
        <StatCard
          title="Cloned Voices"
          value={stats.cloned_voices}
          icon={Target}
          description="Custom voices"
        />
        <StatCard
          title="Storage Used"
          value={stats.total_size}
          icon={HardDrive}
          description="Total file size"
        />
      </div>

      {/* Recent Audio */}
      <Card>
        <CardHeader>
          <CardTitle>Recent Audio Generations</CardTitle>
        </CardHeader>
        <CardContent>
          <RecentAudioList audioFiles={stats.recent_audio} />
        </CardContent>
      </Card>
    </div>
  )
}

function DashboardSkeleton() {
  return (
    <div className="space-y-6">
      <div>
        <Skeleton className="h-8 w-48 mb-2" />
        <Skeleton className="h-4 w-64" />
      </div>
      
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {[1, 2, 3, 4].map((i) => (
          <Card key={i}>
            <CardContent className="p-6">
              <Skeleton className="h-20 w-full" />
            </CardContent>
          </Card>
        ))}
      </div>
      
      <Card>
        <CardHeader>
          <Skeleton className="h-6 w-48" />
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {[1, 2, 3].map((i) => (
              <Skeleton key={i} className="h-24 w-full" />
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
