import type { ReactNode } from 'react'

interface AuthCardProps {
  title: string
  children: ReactNode
  footer: ReactNode
}

export function AuthCard({ title, children, footer }: AuthCardProps) {
  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-50 px-4">
      <div className="w-full max-w-sm space-y-6 rounded-xl bg-white p-8 shadow">
        <h1 className="text-center text-2xl font-bold text-gray-900">{title}</h1>
        {children}
        <p className="text-center text-sm text-gray-600">{footer}</p>
      </div>
    </div>
  )
}