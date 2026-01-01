"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { MessageSquare } from "lucide-react"

export default function DialogPage() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <MessageSquare className="h-5 w-5" />
          Coming Soon
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="text-center py-12">
          <div className="mx-auto w-16 h-16 rounded-full bg-muted flex items-center justify-center mb-4">
            <MessageSquare className="h-8 w-8 text-muted-foreground" />
          </div>
          <h3 className="text-lg font-semibold mb-2">Dialog Feature</h3>
          <p className="text-muted-foreground max-w-md mx-auto">
            Multi-speaker dialog generation is coming soon. Create natural conversations 
            between multiple AI voices for podcasts, audiobooks, and more.
          </p>
        </div>
      </CardContent>
    </Card>
  )
}
