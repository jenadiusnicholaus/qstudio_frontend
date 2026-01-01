"use client"

import { Button } from "@/components/ui/button"
import {
  Sheet,
  SheetContent,
  SheetTrigger,
  SheetTitle,
  SheetDescription,
} from "@/components/ui/sheet"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Menu, Bell, User, Search, LogOut, Settings, Home, Mic, FileAudio, Music, Headphones, BarChart3, Users, Plus } from "lucide-react"
import { useAuthStore } from "@/store/auth"
import { useRouter, usePathname } from "next/navigation"
import dynamic from "next/dynamic"
import { Orb } from "@/components/ui/orb"
import React from "react"

const menuItems = [
  {
    title: "Dashboard",
    url: "/dashboard",
    icon: Home,
  },
  {
    title: "Voice Studio",
    url: "/voice-studio",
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

// Dynamically import the mobile menu to prevent hydration issues
const MobileMenu = dynamic(() => Promise.resolve(function MobileMenu() {
  const router = useRouter()
  const pathname = usePathname()
  const [open, setOpen] = React.useState(false)

  const handleNavigation = (url: string) => {
    router.push(url)
    setOpen(false)
  }

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <Button
          variant="outline"
          size="icon"
          className="shrink-0 md:hidden"
        >
          <Menu className="h-5 w-5" />
          <span className="sr-only">Toggle navigation menu</span>
        </Button>
      </SheetTrigger>
      <SheetContent side="left" className="flex flex-col w-64 p-0">
        <SheetTitle className="sr-only">Navigation Menu</SheetTitle>
        <SheetDescription className="sr-only">Access all dashboard pages and features</SheetDescription>
        <div className="flex flex-col h-full">
          {/* Header */}
          <div className="flex items-center gap-3 px-4 py-4 border-b">
            <div className="size-6">
              <Orb className="h-full w-full" colors={["#3B82F6", "#1D4ED8"]} />
            </div>
            <span className="text-lg font-bold">Q Studio</span>
          </div>

          {/* Menu Items */}
          <div className="flex-1 overflow-auto py-4">
            <div className="space-y-1 px-3">
              {menuItems.map((item) => {
                const isActive = pathname === item.url
                return (
                  <button
                    key={item.title}
                    onClick={() => handleNavigation(item.url)}
                    className={`flex w-full items-center gap-3 rounded-md px-3 py-2 text-sm transition-colors ${
                      isActive
                        ? 'bg-accent text-accent-foreground font-medium'
                        : 'hover:bg-accent hover:text-accent-foreground'
                    }`}
                  >
                    <item.icon className="h-4 w-4" />
                    <span>{item.title}</span>
                  </button>
                )
              })}
            </div>

            <div className="mt-6">
              <div className="px-3 pb-2">
                <h3 className="text-sm font-medium text-muted-foreground">Management</h3>
              </div>
              <div className="space-y-1 px-3">
                {teamItems.map((item) => {
                  const isActive = pathname === item.url
                  return (
                    <button
                      key={item.title}
                      onClick={() => handleNavigation(item.url)}
                      className={`flex w-full items-center gap-3 rounded-md px-3 py-2 text-sm transition-colors ${
                        isActive
                          ? 'bg-accent text-accent-foreground font-medium'
                          : 'hover:bg-accent hover:text-accent-foreground'
                      }`}
                    >
                      <item.icon className="h-4 w-4" />
                      <span>{item.title}</span>
                    </button>
                  )
                })}
              </div>
            </div>
          </div>

          {/* Footer */}
          <div className="border-t p-3">
            <button
              className="flex w-full items-center gap-3 rounded-md px-3 py-2 text-sm hover:bg-accent hover:text-accent-foreground transition-colors"
            >
              <Plus className="h-4 w-4" />
              <span>New Project</span>
            </button>
          </div>
        </div>
      </SheetContent>
    </Sheet>
  )
}), { ssr: false })

export function DashboardNavbar() {
  const { user, logout } = useAuthStore()
  const router = useRouter()

  const handleLogout = () => {
    // Logout and let AuthGuard handle redirection
    logout()
  }

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    // Prevent form submission refresh
    const formData = new FormData(e.target as HTMLFormElement)
    const searchQuery = formData.get('search') as string
    if (searchQuery.trim()) {
      // Handle search logic here
      console.log('Search query:', searchQuery)
    }
  }

  return (
    <header className="flex h-16 items-center gap-4 border-b bg-background px-4 md:px-6">
      {/* Mobile menu */}
      <MobileMenu />

      {/* Logo/Brand */}
      <div className="w-full flex-1">
        <h1 className="text-lg font-semibold">Q Studio</h1>
      </div>

      {/* Search */}
      <div className="flex w-full items-center gap-4 md:ml-auto md:gap-2 lg:gap-4">
        <form className="ml-auto flex-1 sm:flex-initial" onSubmit={handleSearch}>
          <div className="relative">
            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
            <input
              type="search"
              name="search"
              placeholder="Search projects..."
              className="pl-8 h-9 w-full rounded-md border border-input bg-background px-3 py-1 text-sm shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring sm:w-[300px] md:w-[200px] lg:w-[300px]"
            />
          </div>
        </form>

        {/* Notifications */}
        <Button variant="outline" size="icon" className="ml-auto h-8 w-8">
          <Bell className="h-4 w-4" />
          <span className="sr-only">Toggle notifications</span>
        </Button>

        {/* User menu */}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="outline" size="icon" className="h-8 w-8">
              <User className="h-4 w-4" />
              <span className="sr-only">Toggle user menu</span>
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuLabel>
              {user?.first_name || user?.email}
            </DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem>
              <Settings className="mr-2 h-4 w-4" />
              Settings
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem onClick={handleLogout}>
              <LogOut className="mr-2 h-4 w-4" />
              Logout
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  )
}