'use client'

import { useId } from 'react'
import { useTranslations } from 'next-intl'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { zodResolver } from '@hookform/resolvers/zod'
import { Controller, useForm } from 'react-hook-form'
import { LoaderCircle } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Checkbox } from '@/components/ui/checkbox'
import { DialogClose } from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'
import { createUser, updateUser, userKeys } from '@/lib/users/client'
import { userFormSchema, userLimits, type User, type UserFormValues, type UserInput } from '@/lib/users/schema'

export function UserForm({ user, onSaved }: { user?: User; onSaved: () => void }) {
  const t = useTranslations('Users')
  const fieldId = useId()
  const client = useQueryClient()
  const { control, handleSubmit, formState: { errors } } = useForm<UserFormValues, unknown, UserInput>({
    resolver: zodResolver(userFormSchema),
    defaultValues: {
      name: user?.name ?? '',
      age: user ? String(user.age) : '',
      status: user?.status ?? true,
    },
  })
  const save = useMutation({
    mutationFn: (values: UserInput) => user ? updateUser(user.id, values) : createUser(values),
    onSuccess: async (updated) => {
      const queryKey = userKeys.detail(updated.id)
      await client.cancelQueries({ queryKey })
      client.setQueryData(queryKey, updated)
      onSaved()
      await client.invalidateQueries({ queryKey: userKeys.lists })
    },
  })

  const nameId = `${fieldId}-name`
  const ageId = `${fieldId}-age`
  const statusId = `${fieldId}-status`

  return (
    <form noValidate onSubmit={handleSubmit((values) => save.mutate(values))} className="grid gap-4">
      <div className="grid gap-1.5">
        <label htmlFor={nameId} className="text-sm font-medium">{t('name')}</label>
        <Controller
          name="name"
          control={control}
          render={({ field }) => (
            <Input {...field} id={nameId} autoComplete="off" readOnly={save.isPending}
              aria-invalid={Boolean(errors.name)} aria-describedby={errors.name ? `${nameId}-error` : undefined} />
          )}
        />
        {errors.name && <p id={`${nameId}-error`} role="alert" className="text-sm text-destructive">{t('nameError', { min: userLimits.nameMin, max: userLimits.nameMax })}</p>}
      </div>
      <div className="grid gap-1.5">
        <label htmlFor={ageId} className="text-sm font-medium">{t('age')}</label>
        <Controller
          name="age"
          control={control}
          render={({ field }) => (
            <Input {...field} id={ageId} inputMode="numeric" readOnly={save.isPending}
              aria-invalid={Boolean(errors.age)} aria-describedby={errors.age ? `${ageId}-error` : undefined} />
          )}
        />
        {errors.age && <p id={`${ageId}-error`} role="alert" className="text-sm text-destructive">{t('ageError', { min: userLimits.ageMin, max: userLimits.ageMax })}</p>}
      </div>
      <label htmlFor={statusId} className="flex min-h-10 items-center gap-2.5 text-sm font-medium">
        <Controller
          name="status"
          control={control}
          render={({ field }) => (
            <Checkbox id={statusId} name={field.name} ref={field.ref} onBlur={field.onBlur} checked={field.value}
              onCheckedChange={(checked) => field.onChange(checked === true)} disabled={save.isPending} className="relative" />
          )}
        />
        {t('active')}
      </label>
      {save.isError && <p role="alert" className="text-sm text-destructive">{t('saveError')}</p>}
      <div className="flex flex-wrap justify-end gap-2">
        <DialogClose asChild>
          <Button type="button" variant="outline" disabled={save.isPending}>{t('cancel')}</Button>
        </DialogClose>
        <Button type="submit" disabled={save.isPending}>
          {save.isPending && <LoaderCircle aria-hidden="true" className="animate-spin" />}
          {t(save.isPending ? 'saving' : user ? 'save' : 'create')}
        </Button>
      </div>
    </form>
  )
}
