import { useState, type ChangeEvent, type FormEvent } from 'react'
import { Link } from 'react-router-dom'
import { useMutation } from '@apollo/client/react'
import { LOGIN_MUTATION } from '../graphql/auth'
import { NO_ERRORS, parseFormErrors, type FormErrors } from '../graphql/errors'
import { useSignIn } from '../hooks/useSignIn'
import { AuthCard } from '../components/AuthCard'
import { TextField } from '../components/TextField'

export function LoginPage() {
  const [form, setForm] = useState({ email: '', password: '' })
  const [errors, setErrors] = useState<FormErrors>(NO_ERRORS)
  const [login, { loading }] = useMutation(LOGIN_MUTATION)
  const signIn = useSignIn()

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setErrors(NO_ERRORS)
    try {
      const { data } = await login({ variables: { input: form } })
      if (data) signIn(data.login.token, data.login.user)
    } catch (err) {
      setErrors(parseFormErrors(err))
    }
  }

  return (
    <AuthCard
      title="Welcome back"
      footer={<>No account? <Link to="/register" className="text-indigo-600 hover:underline">Sign up</Link></>}
    >
      <form onSubmit={handleSubmit} className="space-y-4" noValidate>
        {errors.form && (
          <div role="alert" className="rounded-md bg-red-50 p-3 text-sm text-red-700">{errors.form}</div>
        )}
        <TextField label="Email" name="email" type="email" autoComplete="email"
          value={form.email} onChange={handleChange} error={errors.fields.email} required />
        <TextField label="Password" name="password" type="password" autoComplete="current-password"
          value={form.password} onChange={handleChange} error={errors.fields.password} required />
        <button type="submit" disabled={loading}
          className="w-full rounded-md bg-indigo-600 py-2 text-sm font-medium text-white hover:bg-indigo-700 disabled:opacity-50">
          {loading ? 'Signing in…' : 'Sign in'}
        </button>
      </form>
    </AuthCard>
  )
}