"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { VoiceButton } from "@/components/ui/voice-button"
import { Mic, Music, FileAudio, BarChart3, Plus, Zap, Waves } from "lucide-react"

export default function DashboardContent() {
  return (
    <div className="space-y-6">
      {/* Welcome Header */}
      <div className="space-y-6">
        <div className="space-y-2">
          <h1 className="text-3xl font-bold tracking-tight">Welcome to Q Studio</h1>
          <p className="text-muted-foreground">
            Create stunning AI-generated voices and audio content with professional tools
          </p>
        </div>
        
        {/* Quick Voice Action */}
        <div className="flex items-center gap-4 p-4 bg-muted/50 rounded-lg">
          <VoiceButton state="idle" className="flex-shrink-0" />
          <div className="space-y-1">
            <p className="text-sm font-medium">Quick Voice Command</p>
            <p className="text-xs text-muted-foreground">Tap to speak and control your studio with voice</p>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="flex flex-wrap gap-4">
        <Button className="gap-2">
          <Plus className="h-4 w-4" />
          New Project
        </Button>
        <Button variant="outline" className="gap-2">
          <Mic className="h-4 w-4" />
          Voice Clone
        </Button>
        <Button variant="outline" className="gap-2">
          <Music className="h-4 w-4" />
          Generate Music
        </Button>
      </div>

      {/* Stats Cards */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Projects</CardTitle>
            <FileAudio className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">12</div>
            <p className="text-xs text-muted-foreground">
              +3 from last month
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Voice Models</CardTitle>
            <Mic className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">8</div>
            <p className="text-xs text-muted-foreground">
              +2 new this week
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Generation Time</CardTitle>
            <Zap className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">2.4s</div>
            <p className="text-xs text-muted-foreground">
              Average response time
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Quality Score</CardTitle>
            <Waves className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">98%</div>
            <p className="text-xs text-muted-foreground">
              Audio quality rating
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Recent Projects */}
      <Card>
        <CardHeader>
          <CardTitle>Recent Projects</CardTitle>
          <CardDescription>Your latest voice generation projects</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="flex items-center justify-between p-4 border rounded-lg">
              <div className="space-y-1">
                <p className="font-medium">Podcast Narration</p>
                <p className="text-sm text-muted-foreground">Professional voice, 15 minutes</p>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-sm text-green-600 bg-green-100 px-2 py-1 rounded">Complete</span>
                <Button variant="outline" size="sm">
                  Download
                </Button>
              </div>
            </div>
            <div className="flex items-center justify-between p-4 border rounded-lg">
              <div className="space-y-1">
                <p className="font-medium">Character Voice</p>
                <p className="text-sm text-muted-foreground">Fantasy character, 8 minutes</p>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-sm text-blue-600 bg-blue-100 px-2 py-1 rounded">Processing</span>
                <Button variant="outline" size="sm" disabled>
                  Download
                </Button>
              </div>
            </div>
            <div className="flex items-center justify-between p-4 border rounded-lg">
              <div className="space-y-1">
                <p className="font-medium">Commercial Voiceover</p>
                <p className="text-sm text-muted-foreground">Upbeat commercial, 30 seconds</p>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-sm text-green-600 bg-green-100 px-2 py-1 rounded">Complete</span>
                <Button variant="outline" size="sm">
                  Download
                </Button>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Usage Analytics */}
      <div className="grid gap-4 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Usage This Month</CardTitle>
            <CardDescription>Voice generation metrics</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex justify-between">
                <span className="text-sm">Minutes Generated</span>
                <span className="font-medium">247 / 500</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div className="bg-blue-600 h-2 rounded-full" style={{ width: '49.4%' }}></div>
              </div>
              <div className="flex justify-between">
                <span className="text-sm">API Calls</span>
                <span className="font-medium">1,247 / 2,000</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div className="bg-green-600 h-2 rounded-full" style={{ width: '62.35%' }}></div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Quick Links</CardTitle>
            <CardDescription>Navigate to key features</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <Button variant="outline" className="w-full justify-start gap-2">
                <Mic className="h-4 w-4" />
                Voice Studio
              </Button>
              <Button variant="outline" className="w-full justify-start gap-2">
                <BarChart3 className="h-4 w-4" />
                Analytics
              </Button>
              <Button variant="outline" className="w-full justify-start gap-2">
                <FileAudio className="h-4 w-4" />
                Project Library
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
