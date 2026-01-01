"use client"

import { AuthGuard } from "@/components/auth/auth-guard"
import { LoginForm } from "@/components/auth/login-form"

export default function LoginPage() {
  return (
    <AuthGuard requireAuth={false}>
      <div className="min-h-screen flex items-center justify-center bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
        <div className="w-full max-w-md">
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold">Q Studio</h1>
            <p className="text-muted-foreground mt-2">AI Voice Generation Platform</p>
          </div>
          <LoginForm />
        </div>
      </div>
    </AuthGuard>
  )
}