'use client'

import { useEffect } from 'react'
import { useRouter, usePathname } from 'next/navigation'
import { useAuthStore } from '@/store/authStore'
import { getMe } from '@/lib/api/auth'

export function AdminGuard({ children }: { children: React.ReactNode }) {
  const { user, isLoading, setUser, setLoading } = useAuthStore()
  const router = useRouter()
  const pathname = usePathname()

  useEffect(() => {
    if (pathname.startsWith('/admin/login')) return
    getMe()
      .then((me) => setUser(me))
      .catch(() => {
        setUser(null)
        router.push('/admin/login')
      })
  }, [pathname]) // eslint-disable-line react-hooks/exhaustive-deps

  if (pathname.startsWith('/admin/login')) return <>{children}</>
  if (isLoading) return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600" />
    </div>
  )
  if (!user) return null

  return <>{children}</>
}
