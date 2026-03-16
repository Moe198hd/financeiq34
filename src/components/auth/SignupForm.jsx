import { useState } from 'react'
import { Eye, EyeOff, Mail, Lock, User } from 'lucide-react'
import { useAuth } from '../../context/AuthContext'
import Button from '../ui/Button'
import toast from 'react-hot-toast'

function PasswordStrength({ password }) {
  const checks = [
    { label: '8+ chars', ok: password.length >= 8 },
    { label: 'Uppercase', ok: /[A-Z]/.test(password) },
    { label: 'Number', ok: /\d/.test(password) },
  ]
  const score = checks.filter(c => c.ok).length

  const colors = ['bg-brand-pink', 'bg-brand-yellow', 'bg-brand-green']
  const labels = ['Weak', 'Fair', 'Strong']

  if (!password) return null

  return (
    <div className="mt-2 space-y-1.5">
      <div className="flex gap-1.5">
        {[0, 1, 2].map(i => (
          <div
            key={i}
            className={`h-1 flex-1 rounded-full transition-all duration-300 ${i < score ? colors[score - 1] : 'bg-white/10'}`}
          />
        ))}
      </div>
      <div className="flex gap-3">
        {checks.map(c => (
          <span
            key={c.label}
            className={`text-[11px] transition-colors ${c.ok ? 'text-brand-green' : 'text-white/30'}`}
          >
            {c.ok ? '✓' : '○'} {c.label}
          </span>
        ))}
      </div>
    </div>
  )
}

export default function SignupForm({ onSuccess }) {
  const { signUp } = useAuth()
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirm, setConfirm] = useState('')
  const [showPass, setShowPass] = useState(false)
  const [loading, setLoading] = useState(false)
  const [errors, setErrors] = useState({})

  const validate = () => {
    const e = {}
    if (!name.trim() || name.trim().length < 2) e.name = 'Enter your name (at least 2 characters)'
    if (!email.trim()) e.email = 'Email is required'
    else if (!/\S+@\S+\.\S+/.test(email)) e.email = 'Enter a valid email'
    if (password.length < 8) e.password = 'Password must be at least 8 characters'
    if (password !== confirm) e.confirm = "Passwords don't match"
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!validate()) return
    setLoading(true)
    try {
      const { user } = await signUp(name.trim(), email.trim().toLowerCase(), password)
      // If email confirmation required, user is null and we show success message
      onSuccess(email.trim().toLowerCase())
    } catch (err) {
      const msg = err.message ?? 'Sign up failed'
      if (msg.toLowerCase().includes('already registered')) {
        setErrors({ email: 'An account with this email already exists' })
      } else {
        toast.error(msg)
      }
    } finally {
      setLoading(false)
    }
  }

  const setField = (setter, field) => (e) => {
    setter(e.target.value)
    setErrors(p => ({ ...p, [field]: '' }))
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {/* Name */}
      <div>
        <label className="label">Your Name</label>
        <div className="relative">
          <User className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30" />
          <input
            type="text"
            placeholder="Alex Johnson"
            value={name}
            onChange={setField(setName, 'name')}
            className={`input-field pl-10 ${errors.name ? 'border-brand-pink/60' : ''}`}
            autoComplete="name"
          />
        </div>
        {errors.name && <p className="text-brand-pink text-xs mt-1.5">{errors.name}</p>}
      </div>

      {/* Email */}
      <div>
        <label className="label">Email</label>
        <div className="relative">
          <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30" />
          <input
            type="email"
            placeholder="you@example.com"
            value={email}
            onChange={setField(setEmail, 'email')}
            className={`input-field pl-10 ${errors.email ? 'border-brand-pink/60' : ''}`}
            autoComplete="email"
            autoCapitalize="none"
          />
        </div>
        {errors.email && <p className="text-brand-pink text-xs mt-1.5">{errors.email}</p>}
      </div>

      {/* Password */}
      <div>
        <label className="label">Password</label>
        <div className="relative">
          <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30" />
          <input
            type={showPass ? 'text' : 'password'}
            placeholder="Create a strong password"
            value={password}
            onChange={setField(setPassword, 'password')}
            className={`input-field pl-10 pr-11 ${errors.password ? 'border-brand-pink/60' : ''}`}
            autoComplete="new-password"
          />
          <button
            type="button"
            onClick={() => setShowPass(v => !v)}
            className="absolute right-3.5 top-1/2 -translate-y-1/2 text-white/30 hover:text-white/60 transition-colors"
          >
            {showPass ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
          </button>
        </div>
        {errors.password
          ? <p className="text-brand-pink text-xs mt-1.5">{errors.password}</p>
          : <PasswordStrength password={password} />
        }
      </div>

      {/* Confirm Password */}
      <div>
        <label className="label">Confirm Password</label>
        <div className="relative">
          <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30" />
          <input
            type={showPass ? 'text' : 'password'}
            placeholder="Repeat your password"
            value={confirm}
            onChange={setField(setConfirm, 'confirm')}
            className={`input-field pl-10 ${errors.confirm ? 'border-brand-pink/60' : ''}`}
            autoComplete="new-password"
          />
        </div>
        {errors.confirm && <p className="text-brand-pink text-xs mt-1.5">{errors.confirm}</p>}
      </div>

      <Button type="submit" variant="primary" size="xl" fullWidth loading={loading} className="mt-2">
        Create Account
      </Button>

      <p className="text-center text-xs text-white/30 px-2">
        By signing up you agree to our Terms of Service and Privacy Policy.
      </p>
    </form>
  )
}
