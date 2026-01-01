"use client"

import { useMemo } from "react"
import { usePathname } from "next/navigation"

// Import all page content components
import DashboardContent from "@/components/dashboard-content"
import VoiceStudioPage from "@/app/voice-studio/single-speaker/page"
import AnalyticsPage from "@/app/analytics/page" 
import ProjectsPage from "@/app/projects/page"
import SettingsPage from "@/app/settings/page"
import LibraryPage from "@/app/library/page"
import MusicPage from "@/app/music/page"
import TeamPage from "@/app/team/page"

// Define page components mapping
const pageComponents: Record<string, React.ComponentType> = {
  '/dashboard': DashboardContent,
  '/voice-studio': VoiceStudioPage,
  '/analytics': AnalyticsPage,
  '/projects': ProjectsPage,
  '/settings': SettingsPage,
  '/library': LibraryPage,
  '/music': MusicPage,
  '/team': TeamPage,
}

export function DashboardApp() {
  const pathname = usePathname()
  
  // Directly derive the component from pathname without state
  const PageComponent = useMemo(() => {
    return pageComponents[pathname] || pageComponents['/dashboard']
  }, [pathname])

  return <PageComponent />
}