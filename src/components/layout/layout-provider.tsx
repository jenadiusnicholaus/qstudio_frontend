"use client"

import { usePathname } from "next/navigation"
import { SidebarProvider, SidebarInset } from "@/components/ui/sidebar"
import { DashboardSidebar } from "./dashboard-sidebar"
import { DashboardNavbar } from "./dashboard-navbar"
import { DashboardFooter } from "./dashboard-footer"
import { AuthGuard } from "@/components/auth/auth-guard"

interface LayoutProviderProps {
  children: React.ReactNode
}

const dashboardRoutes = [
  '/dashboard',
  '/voice-studio',
  '/analytics',
  '/projects',
  '/settings',
  '/library',
  '/music',
  '/team'
]

export function LayoutProvider({ children }: LayoutProviderProps) {
  const pathname = usePathname()
  
  // Check if current route is a dashboard route (exact match or starts with the route)
  const isDashboardRoute = dashboardRoutes.some(route => 
    pathname === route || pathname.startsWith(route + '/')
  )
  
  // If not a dashboard route, render children without layout
  if (!isDashboardRoute) {
    return <>{children}</>
  }
  
  // If dashboard route, wrap with dashboard layout
  return (
    <AuthGuard requireAuth={true}>
      <SidebarProvider>
        <div className="flex min-h-screen w-full">
          <DashboardSidebar />
          <SidebarInset className="flex flex-1 flex-col">
            <DashboardNavbar />
            <main className="flex-1 p-4 md:p-6 space-y-6">
              {children}
            </main>
            <DashboardFooter />
          </SidebarInset>
        </div>
      </SidebarProvider>
    </AuthGuard>
  )
}
