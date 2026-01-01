"use client"

import { SidebarProvider, SidebarInset } from "@/components/ui/sidebar"
import { DashboardSidebar } from "./dashboard-sidebar"
import { DashboardNavbar } from "./dashboard-navbar"
import { DashboardFooter } from "./dashboard-footer"
import { AuthGuard } from "@/components/auth/auth-guard"

interface DashboardLayoutProps {
  children: React.ReactNode
}

export function DashboardLayout({ children }: DashboardLayoutProps) {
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