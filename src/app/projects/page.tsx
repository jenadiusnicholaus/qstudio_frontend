import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { FolderOpen, Plus, MoreHorizontal, Play, Download, Share } from "lucide-react"

export default function ProjectsPage() {
  return (
    <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <FolderOpen className="h-6 w-6" />
              <h1 className="text-3xl font-bold tracking-tight">Projects</h1>
            </div>
            <p className="text-muted-foreground">
              Manage your voice generation projects and audio files
            </p>
          </div>
          <Button>
            <Plus className="mr-2 h-4 w-4" />
            New Project
          </Button>
        </div>

        {/* Stats */}
        <div className="grid gap-4 md:grid-cols-3">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                Total Projects
              </CardTitle>
              <FolderOpen className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">23</div>
              <p className="text-xs text-muted-foreground">
                5 active, 18 completed
              </p>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                Audio Files
              </CardTitle>
              <Play className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">147</div>
              <p className="text-xs text-muted-foreground">
                12.4 GB total storage
              </p>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                Shared Projects
              </CardTitle>
              <Share className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">8</div>
              <p className="text-xs text-muted-foreground">
                3 public, 5 private
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Projects Grid */}
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {[
            {
              name: "Product Demo Narration",
              description: "Professional narration for company product demo video",
              voices: 2,
              files: 8,
              lastModified: "2 hours ago",
              status: "Active"
            },
            {
              name: "Podcast Intro/Outro",
              description: "Custom voice branding for weekly podcast episodes",
              voices: 1,
              files: 4,
              lastModified: "1 day ago",
              status: "Completed"
            },
            {
              name: "E-learning Course",
              description: "Multi-voice educational content for online course",
              voices: 5,
              files: 23,
              lastModified: "3 days ago",
              status: "Active"
            },
            {
              name: "Audio Book Chapter",
              description: "Voice narration for fiction audiobook project",
              voices: 3,
              files: 12,
              lastModified: "5 days ago",
              status: "Completed"
            },
            {
              name: "Commercial Campaign",
              description: "Voice over work for advertising campaign",
              voices: 2,
              files: 6,
              lastModified: "1 week ago",
              status: "Completed"
            },
            {
              name: "Customer Support Bot",
              description: "Voice responses for automated support system",
              voices: 1,
              files: 15,
              lastModified: "2 weeks ago",
              status: "Active"
            },
          ].map((project, index) => (
            <Card key={index} className="cursor-pointer hover:shadow-md transition-shadow">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <div className="space-y-1">
                  <CardTitle className="text-lg">{project.name}</CardTitle>
                  <CardDescription className="line-clamp-2">
                    {project.description}
                  </CardDescription>
                </div>
                <Button variant="ghost" size="sm">
                  <MoreHorizontal className="h-4 w-4" />
                </Button>
              </CardHeader>
              <CardContent>
                <div className="flex items-center justify-between text-sm text-muted-foreground">
                  <div className="flex items-center gap-4">
                    <span>{project.voices} voices</span>
                    <span>{project.files} files</span>
                  </div>
                  <span className={`px-2 py-1 rounded-full text-xs ${
                    project.status === 'Active' 
                      ? 'bg-blue-100 text-blue-700' 
                      : 'bg-green-100 text-green-700'
                  }`}>
                    {project.status}
                  </span>
                </div>
                <div className="flex items-center justify-between mt-4">
                  <span className="text-xs text-muted-foreground">
                    Modified {project.lastModified}
                  </span>
                  <div className="flex gap-1">
                    <Button size="sm" variant="ghost">
                      <Play className="h-3 w-3" />
                    </Button>
                    <Button size="sm" variant="ghost">
                      <Download className="h-3 w-3" />
                    </Button>
                    <Button size="sm" variant="ghost">
                      <Share className="h-3 w-3" />
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
  )
}