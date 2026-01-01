"use client"

import { AuthGuard } from "@/components/auth/auth-guard"
import { RegisterForm } from "@/components/auth/register-form"

export default function RegisterPage() {
  return (
    <AuthGuard requireAuth={false}>
      <div className="min-h-screen flex items-center justify-center bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
        <div className="w-full max-w-md">
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold">Q Studio</h1>
            <p className="text-muted-foreground mt-2">AI Voice Generation Platform</p>
          </div>
          <RegisterForm />
        </div>
      </div>
    </AuthGuard>
  )
}