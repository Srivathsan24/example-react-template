import React from 'react'
import { useForm } from 'react-hook-form'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '@hooks/useAuth'
import { Button } from '@components/ui/Button'
import { Input } from '@components/ui/Input'
import { LoginCredentials } from '@typedefs/auth.types'
import { ROUTES } from '@routes/routes.config'

export const LoginForm: React.FC = () => {
  const { login } = useAuth()
  const navigate = useNavigate()
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    setError,
  } = useForm<LoginCredentials>()

  const onSubmit = async (data: LoginCredentials) => {
    try {
      await login(data)
      navigate(ROUTES.DASHBOARD)
    } catch {
      setError('root', { message: 'Invalid email or password' })
    }
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4">
      <h1 className="text-2xl font-bold text-gray-900">Sign in</h1>

      <Input
        label="Email"
        type="email"
        error={errors.email?.message}
        {...register('email', { required: 'Email is required' })}
      />

      <Input
        label="Password"
        type="password"
        error={errors.password?.message}
        {...register('password', { required: 'Password is required' })}
      />

      {errors.root && (
        <p className="rounded-md bg-red-50 p-3 text-sm text-red-600">{errors.root.message}</p>
      )}

      <Button type="submit" isLoading={isSubmitting} className="mt-2">
        Sign In
      </Button>
    </form>
  )
}
