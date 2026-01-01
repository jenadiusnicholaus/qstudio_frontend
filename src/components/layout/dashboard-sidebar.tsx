"use client"

import Link from "next/link"
import { useRouter, usePathname } from "next/navigation"
import { useState } from "react"
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar"
import { Orb } from "@/components/ui/orb"
import { 
  Home, 
  Settings, 
  Mic, 
  Music, 
  FileAudio, 
  Users,
  BarChart3,
  Headphones,
  Plus,
  ChevronDown,
  ChevronRight,
  User,
  MessageSquare
} from "lucide-react"

interface MenuItem {
  title: string
  url: string
  icon: any
  children?: MenuItem[]
}

const menuItems: MenuItem[] = [
  {
    title: "Dashboard",
    url: "/dashboard",
    icon: Home,
  },
  {
    title: "Voice Studio",
    url: "/voice-studio/single-speaker",
    icon: Mic,
  },
  {
    title: "Audio Library",
    url: "/library",
    icon: FileAudio,
  },
  {
    title: "Music Generation",
    url: "/music",
    icon: Music,
  },
  {
    title: "Projects",
    url: "/projects",
    icon: Headphones,
  },
  {
    title: "Analytics",
    url: "/analytics",
    icon: BarChart3,
  },
]

const teamItems = [
  {
    title: "Team Members",
    url: "/team",
    icon: Users,
  },
  {
    title: "Settings",
    url: "/settings",
    icon: Settings,
  },
]

export function DashboardSidebar() {
  const router = useRouter()
  const pathname = usePathname()

  const handleNavigation = (e: React.MouseEvent, url: string) => {
    e.preventDefault()
    router.push(url)
  }

  return (
    <Sidebar>
      <SidebarContent>
        <SidebarGroup>
          <div className="flex items-center gap-3 px-2 py-1">
            <div className="size-6">
              <Orb className="h-full w-full" colors={["#3B82F6", "#1D4ED8"]} />
            </div>
            <SidebarGroupLabel className="text-lg font-bold">Q Studio</SidebarGroupLabel>
          </div>
          <SidebarGroupContent>
            <SidebarMenu>
              {menuItems.map((item) => {
                const isActive = pathname === item.url || pathname.startsWith(item.url.split('/').slice(0, 3).join('/'))
                return (
                  <SidebarMenuItem key={item.title}>
                    <button 
                      onClick={(e) => handleNavigation(e, item.url)}
                      className={`flex w-full items-center gap-2 rounded-md p-2 text-sm hover:bg-accent hover:text-accent-foreground transition-colors border-0 text-left ${
                        isActive 
                          ? 'bg-accent text-accent-foreground font-medium' 
                          : 'bg-transparent'
                      }`}
                    >
                      <item.icon className="h-4 w-4" />
                      <span>{item.title}</span>
                    </button>
                  </SidebarMenuItem>
                )
              })}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        <SidebarGroup>
          <SidebarGroupLabel>Management</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {teamItems.map((item) => {
                const isActive = pathname === item.url
                return (
                  <SidebarMenuItem key={item.title}>
                    <button 
                      onClick={(e) => handleNavigation(e, item.url)}
                      className={`flex w-full items-center gap-2 rounded-md p-2 text-sm hover:bg-accent hover:text-accent-foreground transition-colors border-0 text-left ${
                        isActive 
                          ? 'bg-accent text-accent-foreground font-medium' 
                          : 'bg-transparent'
                      }`}
                    >
                      <item.icon className="h-4 w-4" />
                      <span>{item.title}</span>
                    </button>
                  </SidebarMenuItem>
                )
              })}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      <SidebarFooter>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton>
              <Plus />
              <span>New Project</span>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
    </Sidebar>
  )
}