"use client"

import { usePathname, useRouter } from "next/navigation"
import { useEffect } from "react"
import { User, MessageSquare } from "lucide-react"

export default function VoiceStudioLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const pathname = usePathname()
  const router = useRouter()

  const tabs = [
    {
      name: "Single Speaker",
      path: "/voice-studio/single-speaker",
      icon: User,
    },
    {
      name: "Dialog",
      path: "/voice-studio/dialog",
      icon: MessageSquare,
    },
  ]

  // Redirect to single-speaker if on voice-studio root
  useEffect(() => {
    if (pathname === "/voice-studio") {
      router.replace("/voice-studio/single-speaker")
    }
  }, [pathname, router])

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Voice Studio</h1>
        <p className="text-muted-foreground">
          Convert text to natural-sounding speech with AI-powered voices
        </p>
      </div>

      {/* Tabs Navigation */}
      <div className="border-b">
        <nav className="flex space-x-2" aria-label="Voice Studio Tabs">
          {tabs.map((tab) => {
            const isActive = pathname === tab.path
            const Icon = tab.icon

            return (
              <button
                key={tab.path}
                onClick={() => router.push(tab.path)}
                className={`
                  flex items-center gap-2 px-4 py-2 text-sm font-medium border-b-2 transition-colors
                  ${
                    isActive
                      ? "border-primary text-primary"
                      : "border-transparent text-muted-foreground hover:text-foreground hover:border-muted"
                  }
                `}
              >
                <Icon className="h-4 w-4" />
                {tab.name}
              </button>
            )
          })}
        </nav>
      </div>

      {/* Content */}
      <div>{children}</div>
    </div>
  )
}
