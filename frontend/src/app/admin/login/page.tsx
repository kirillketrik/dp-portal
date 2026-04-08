'use client'

import { useRouter } from 'next/navigation'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { toast } from 'sonner'
import { login } from '@/lib/api/auth'
import { useAuthStore } from '@/store/authStore'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Loader2, ShieldCheck } from 'lucide-react'

const schema = z.object({
  username: z.string().min(1, 'Введите логин'),
  password: z.string().min(1, 'Введите пароль'),
})

type FormValues = z.infer<typeof schema>

export default function LoginPage() {
  const router = useRouter()
  const setUser = useAuthStore((s) => s.setUser)

  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<FormValues>({
    resolver: zodResolver(schema),
  })

  async function onSubmit(data: FormValues) {
    try {
      console.log("submitted")
      const user = await login(data.username, data.password)
      setUser(user)
      toast.success('Вход выполнен')
      router.push('/admin/categories')
    } catch {
      toast.error('Неверный логин или пароль')
    }
  }

  return (
    <div
      className="min-h-screen flex items-center justify-center p-4"
      style={{
        background: 'linear-gradient(135deg, var(--mvd-blue-dark) 0%, var(--mvd-blue) 60%, var(--mvd-blue-light) 100%)',
      }}
    >
      <div className="w-full max-w-sm">
        {/* Emblem */}
        <div className="text-center mb-8 select-none">
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-white/10 border-2 border-white/25 mb-4 shadow-lg">
            <ShieldCheck className="w-10 h-10 text-white" strokeWidth={1.5} />
          </div>
          <div className="text-white font-bold text-xl tracking-wide">Лицей МВД</div>
          <div className="text-blue-200 text-sm mt-0.5">Республики Беларусь</div>
        </div>

        <Card className="shadow-2xl border-0">
          <CardHeader className="pb-4 border-b border-border/50">
            <CardTitle className="text-base">Вход в систему</CardTitle>
            <CardDescription className="text-xs">Панель управления порталом</CardDescription>
          </CardHeader>
          <CardContent className="pt-5">
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
              <div className="space-y-1.5">
                <Label htmlFor="username">Логин</Label>
                <Input
                  id="username"
                  type="text"
                  placeholder="Введите логин"
                  autoFocus
                  autoComplete="username"
                  {...register('username')}
                />
                {errors.username && (
                  <p className="text-xs text-destructive">{errors.username.message}</p>
                )}
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="password">Пароль</Label>
                <Input
                  id="password"
                  type="password"
                  placeholder="Введите пароль"
                  autoComplete="current-password"
                  {...register('password')}
                />
                {errors.password && (
                  <p className="text-xs text-destructive">{errors.password.message}</p>
                )}
              </div>

              <Button type="submit" className="w-full mt-2" disabled={isSubmitting}>
                {isSubmitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                {isSubmitting ? 'Выполняется вход...' : 'Войти'}
              </Button>
            </form>
          </CardContent>
        </Card>

        <p className="text-center text-blue-300/50 text-xs mt-6">
          Учебный портал · Лицей МВД РБ
        </p>
      </div>
    </div>
  )
}
