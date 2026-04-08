'use client'

import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { toast } from 'sonner'
import { changePassword } from '@/lib/api/auth'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Loader2 } from 'lucide-react'

const schema = z.object({
  oldPassword: z.string().min(1, 'Введите текущий пароль'),
  newPassword: z.string().min(8, 'Минимум 8 символов'),
  confirm: z.string().min(1, 'Повторите новый пароль'),
}).refine((d) => d.newPassword === d.confirm, {
  message: 'Новые пароли не совпадают',
  path: ['confirm'],
})

type FormValues = z.infer<typeof schema>

export default function PasswordPage() {
  const { register, handleSubmit, reset, formState: { errors, isSubmitting } } = useForm<FormValues>({
    resolver: zodResolver(schema),
  })

  async function onSubmit(data: FormValues) {
    try {
      await changePassword(data.oldPassword, data.newPassword)
      toast.success('Пароль успешно изменён')
      reset()
    } catch {
      toast.error('Ошибка. Проверьте текущий пароль.')
    }
  }

  return (
    <div className="max-w-md">
      <div className="mb-6">
        <h1 className="text-2xl font-bold tracking-tight">Смена пароля</h1>
        <p className="text-muted-foreground text-sm mt-1">Изменить пароль учётной записи администратора</p>
      </div>

      <Card>
        <CardHeader className="pb-4">
          <CardTitle className="text-base">Новый пароль</CardTitle>
          <CardDescription className="text-xs">Минимум 8 символов</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <div className="space-y-1.5">
              <Label htmlFor="old">Текущий пароль</Label>
              <Input id="old" type="password" {...register('oldPassword')} />
              {errors.oldPassword && <p className="text-xs text-destructive">{errors.oldPassword.message}</p>}
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="new">Новый пароль</Label>
              <Input id="new" type="password" {...register('newPassword')} />
              {errors.newPassword && <p className="text-xs text-destructive">{errors.newPassword.message}</p>}
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="confirm">Повторите новый пароль</Label>
              <Input id="confirm" type="password" {...register('confirm')} />
              {errors.confirm && <p className="text-xs text-destructive">{errors.confirm.message}</p>}
            </div>

            <Button type="submit" disabled={isSubmitting} className="w-full">
              {isSubmitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              Сохранить
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}
