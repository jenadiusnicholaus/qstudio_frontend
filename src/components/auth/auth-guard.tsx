"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { useAuthStore } from "@/store/auth"
import { Loader2 } from "lucide-react"

interface AuthGuardProps {
  children: React.ReactNode
  requireAuth?: boolean
  redirectTo?: string
}

export function AuthGuard({ 
  children, 
  requireAuth = true, 
  redirectTo = "/auth/login" 
}: AuthGuardProps) {
  const { isAuthenticated, initializeAuth, isLoading } = useAuthStore()
  const router = useRouter()
  const [isInitialized, setIsInitialized] = useState(false)

  // Initialize auth state once on mount
  useEffect(() => {
    let isMounted = true

    const initialize = async () => {
      try {
        await initializeAuth()
        if (isMounted) {
          setIsInitialized(true)
        }
      } catch (error) {
        console.error('Auth initialization failed:', error)
        if (isMounted) {
          setIsInitialized(true)
        }
      }
    }

    initialize()

    return () => {
      isMounted = false
    }
  }, [initializeAuth])

  // Handle redirects once initialized
  useEffect(() => {
    if (!isInitialized || isLoading) return

    // Protected route: redirect to login if not authenticated
    if (requireAuth && !isAuthenticated) {
      router.replace(redirectTo)
      return
    }

    // Auth pages: redirect to dashboard if already authenticated
    if (!requireAuth && isAuthenticated) {
      router.replace("/dashboard")
      return
    }
  }, [isInitialized, isLoading, isAuthenticated, requireAuth, redirectTo, router])

  // Show loading during initialization or auth check
  if (!isInitialized || isLoading) {
    return (
      <div className="flex h-screen w-full items-center justify-center">
        <div className="flex flex-col items-center space-y-4">
          <Loader2 className="h-8 w-8 animate-spin" />
          <p className="text-sm text-muted-foreground">Checking authentication...</p>
        </div>
      </div>
    )
  }

  // Don't render anything while redirecting
  if ((requireAuth && !isAuthenticated) || (!requireAuth && isAuthenticated)) {
    return (
      <div className="flex h-screen w-full items-center justify-center">
        <div className="flex flex-col items-center space-y-4">
          <Loader2 className="h-8 w-8 animate-spin" />
          <p className="text-sm text-muted-foreground">
            {requireAuth ? "Redirecting to login..." : "Redirecting to dashboard..."}
          </p>
        </div>
      </div>
    )
  }

  // Render children if auth requirements are met
  return <>{children}</>
}

// Higher-order component for protecting pages
export function withAuth<T extends object>(
  Component: React.ComponentType<T>,
  options?: { requireAuth?: boolean; redirectTo?: string }
) {
  return function ProtectedComponent(props: T) {
    return (
      <AuthGuard 
        requireAuth={options?.requireAuth} 
        redirectTo={options?.redirectTo}
      >
        <Component {...props} />
      </AuthGuard>
    )
  }
}