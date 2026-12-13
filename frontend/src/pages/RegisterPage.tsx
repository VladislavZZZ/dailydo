import { Link } from 'react-router-dom'
import { useState, type ChangeEvent, type FormEvent } from 'react'
import { useMutation } from '@apollo/client/react'
import { REGISTER_MUTATION  } from '../graphql/auth'
import { NO_ERRORS, parseFormErrors, type FormErrors } from '../graphql/errors'
import { useSignIn } from '../hooks/useSignIn'
import { AuthCard } from '../components/AuthCard'
import { TextField } from '../components/TextField'

export function RegisterPage() {
    const [form, setForm] = useState({ email: '', username: '', password: '' })
    const [errors, setErrors] = useState<FormErrors>(NO_ERRORS)
    const [register, { loading }] = useMutation(REGISTER_MUTATION)
    const signIn = useSignIn()

    const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
        setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }))
    }

    const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault()
        setErrors(NO_ERRORS)
        try {
            const { data } = await register({ variables: { input: form } })
            if (data) signIn(data.register.token, data.register.user)
        } catch (err) {
            setErrors(parseFormErrors(err))
        }
    }
    
    return (
    <AuthCard
      title="Create Account"
      footer={<>Already have an account? <Link to="/login" className="text-indigo-600 hover:underline">Log in</Link></>}
    >
      <form onSubmit={handleSubmit} className="space-y-4" noValidate>
        {errors.form && (
          <div role="alert" className="rounded-md bg-red-50 p-3 text-sm text-red-700">{errors.form}</div>
        )}
        <TextField label="Email" name="email" type="email" autoComplete="email"
          value={form.email} onChange={handleChange} error={errors.fields.email} required />
        <TextField label="Username" name="username" type="text" autoComplete="username"
          value={form.username} onChange={handleChange} error={errors.fields.username} required />
        <TextField label="Password" name="password" type="password" autoComplete="new-password"
          value={form.password} onChange={handleChange} error={errors.fields.password} required />
        <button type="submit" disabled={loading}
          className="w-full rounded-md bg-indigo-600 py-2 text-sm font-medium text-white hover:bg-indigo-700 disabled:opacity-50">
          {loading ? 'Creating account…' : 'Sign up'}
        </button>
      </form>
    </AuthCard>
    )
}