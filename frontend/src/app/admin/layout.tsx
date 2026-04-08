'use client'

import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import { AdminGuard } from '@/components/admin/AdminGuard'
import { logout } from '@/lib/api/auth'
import { useAuthStore } from '@/store/authStore'
import { Button } from '@/components/ui/button'
import { Separator } from '@/components/ui/separator'
import { Badge } from '@/components/ui/badge'
import {
  FolderTree,
  Newspaper,
  KeyRound,
  LogOut,
  ArrowLeft,
  ShieldCheck,
} from 'lucide-react'
import { cn } from '@/lib/utils'

const NAV_ITEMS = [
  { href: '/admin/categories', label: 'Каталоги',     icon: FolderTree },
  { href: '/admin/news',       label: 'Новости',      icon: Newspaper },
  { href: '/admin/password',   label: 'Смена пароля', icon: KeyRound },
]

function Sidebar() {
  const pathname = usePathname()
  const router = useRouter()
  const { user, setUser } = useAuthStore()

  async function handleLogout() {
    await logout()
    setUser(null)
    router.push('/admin/login')
  }

  return (
    <aside
      className="w-60 shrink-0 flex flex-col min-h-screen border-r border-sidebar-border"
      style={{ background: 'var(--sidebar)' }}
    >
      {/* Logo */}
      <div className="px-4 py-5">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-lg bg-white/10 border border-white/15 flex items-center justify-center shrink-0">
            <ShieldCheck className="w-5 h-5 text-white" strokeWidth={1.5} />
          </div>
          <div>
            <div className="text-white text-sm font-semibold leading-tight">Лицей МВД</div>
            <div className="text-[11px]" style={{ color: 'var(--sidebar-foreground)', opacity: 0.5 }}>
              Панель управления
            </div>
          </div>
        </div>
      </div>

      <Separator className="bg-white/10" />

      {/* User badge */}
      {user && (
        <div className="px-4 py-3">
          <div className="flex items-center gap-2">
            <div
              className="w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold uppercase text-white"
              style={{ background: 'var(--mvd-blue-light)' }}
            >
              {user.username[0]}
            </div>
            <div className="min-w-0">
              <div className="text-white text-xs font-medium truncate">{user.username}</div>
              <Badge variant="outline" className="text-[10px] px-1.5 py-0 border-white/20 text-white/50 h-4 mt-0.5">
                Администратор
              </Badge>
            </div>
          </div>
        </div>
      )}

      <Separator className="bg-white/10" />

      {/* Nav */}
      <nav className="flex-1 px-2 py-3 space-y-0.5">
        {NAV_ITEMS.map(({ href, label, icon: Icon }) => {
          const active = pathname.startsWith(href)
          return (
            <Link
              key={href}
              href={href}
              className={cn(
                'flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-colors',
                active
                  ? 'bg-white/15 text-white font-medium'
                  : 'text-white/60 hover:bg-white/8 hover:text-white'
              )}
            >
              <Icon className="w-4 h-4 shrink-0" />
              {label}
            </Link>
          )
        })}
      </nav>

      <Separator className="bg-white/10" />

      {/* Bottom */}
      <div className="px-2 py-3 space-y-0.5">
        <Link
          href="/"
          className="flex items-center gap-3 px-3 py-2 rounded-lg text-sm text-white/50 hover:bg-white/8 hover:text-white transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          На сайт
        </Link>
        <button
          onClick={handleLogout}
          className="w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm text-red-400/80 hover:bg-red-900/25 hover:text-red-300 transition-colors"
        >
          <LogOut className="w-4 h-4" />
          Выйти
        </button>
      </div>
    </aside>
  )
}

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()
  const isLogin = pathname.startsWith('/admin/login')

  return (
    <AdminGuard>
      {isLogin ? (
        children
      ) : (
        <div className="flex min-h-screen bg-background">
          <Sidebar />
          <div className="flex-1 overflow-auto p-8">{children}</div>
        </div>
      )}
    </AdminGuard>
  )
}
