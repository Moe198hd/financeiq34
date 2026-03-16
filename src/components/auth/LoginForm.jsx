import { useState } from 'react'
import { Eye, EyeOff, Mail, Lock } from 'lucide-react'
import { useAuth } from '../../context/AuthContext'
import Button from '../ui/Button'
import toast from 'react-hot-toast'

export default function LoginForm({ onForgotPassword }) {
  const { signIn } = useAuth()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPass, setShowPass] = useState(false)
  const [loading, setLoading] = useState(false)
  const [errors, setErrors] = useState({})

  const validate = () => {
    const e = {}
    if (!email.trim()) e.email = 'Email is required'
    else if (!/\S+@\S+\.\S+/.test(email)) e.email = 'Enter a valid email'
    if (!password) e.password = 'Password is required'
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!validate()) return
    setLoading(true)
    try {
      await signIn(email.trim().toLowerCase(), password)
      // Navigation handled by App.jsx auth state listener
    } catch (err) {
      const msg = err.message ?? 'Login failed'
      if (msg.toLowerCase().includes('invalid login')) {
        setErrors({ password: 'Incorrect email or password' })
      } else if (msg.toLowerCase().includes('email not confirmed')) {
        setErrors({ email: 'Please verify your email first' })
      } else {
        toast.error(msg)
      }
    } finally {
      setLoading(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {/* Email */}
      <div>
        <label className="label">Email</label>
        <div className="relative">
          <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30" />
          <input
            type="email"
            placeholder="you@example.com"
            value={email}
            onChange={e => { setEmail(e.target.value); setErrors(p => ({ ...p, email: '' })) }}
            className={`input-field pl-10 ${errors.email ? 'border-brand-pink/60' : ''}`}
            autoComplete="email"
            autoCapitalize="none"
          />
        </div>
        {errors.email && <p className="text-brand-pink text-xs mt-1.5">{errors.email}</p>}
      </div>

      {/* Password */}
      <div>
        <div className="flex justify-between items-center mb-1.5">
          <label className="label mb-0">Password</label>
          <button
            type="button"
            onClick={onForgotPassword}
            className="text-xs text-brand-purple hover:text-brand-cyan transition-colors"
          >
            Forgot password?
          </button>
        </div>
        <div className="relative">
          <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30" />
          <input
            type={showPass ? 'text' : 'password'}
            placeholder="••••••••"
            value={password}
            onChange={e => { setPassword(e.target.value); setErrors(p => ({ ...p, password: '' })) }}
            className={`input-field pl-10 pr-11 ${errors.password ? 'border-brand-pink/60' : ''}`}
            autoComplete="current-password"
          />
          <button
            type="button"
            onClick={() => setShowPass(v => !v)}
            className="absolute right-3.5 top-1/2 -translate-y-1/2 text-white/30 hover:text-white/60 transition-colors"
          >
            {showPass ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
          </button>
        </div>
        {errors.password && <p className="text-brand-pink text-xs mt-1.5">{errors.password}</p>}
      </div>

      <Button type="submit" variant="primary" size="xl" fullWidth loading={loading} className="mt-2">
        Sign In
      </Button>
    </form>
  )
}
