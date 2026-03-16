import { useState } from 'react'
import { Mail, ArrowLeft, CheckCircle2 } from 'lucide-react'
import { useAuth } from '../../context/AuthContext'
import Button from '../ui/Button'

export default function ResetPasswordForm({ onBack }) {
  const { resetPassword } = useAuth()
  const [email, setEmail] = useState('')
  const [loading, setLoading] = useState(false)
  const [sent, setSent] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!email.trim()) { setError('Please enter your email'); return }
    if (!/\S+@\S+\.\S+/.test(email)) { setError('Enter a valid email'); return }

    setLoading(true)
    try {
      await resetPassword(email.trim().toLowerCase())
      setSent(true)
    } catch (err) {
      setError(err.message ?? 'Something went wrong. Try again.')
    } finally {
      setLoading(false)
    }
  }

  if (sent) {
    return (
      <div className="text-center py-4 space-y-4">
        <div className="flex justify-center">
          <div className="w-16 h-16 rounded-full bg-brand-green/10 border border-brand-green/30 flex items-center justify-center">
            <CheckCircle2 className="w-8 h-8 text-brand-green" />
          </div>
        </div>
        <div>
          <h3 className="font-semibold text-white text-lg">Check your inbox</h3>
          <p className="text-white/50 text-sm mt-1.5">
            We sent a password reset link to <span className="text-white/70">{email}</span>.
            Check your spam folder if you don't see it.
          </p>
        </div>
        <button
          onClick={onBack}
          className="text-brand-purple text-sm font-semibold hover:text-brand-cyan transition-colors"
        >
          ← Back to sign in
        </button>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <button
          type="button"
          onClick={onBack}
          className="flex items-center gap-1.5 text-white/40 hover:text-white/70 transition-colors text-sm mb-4"
        >
          <ArrowLeft className="w-4 h-4" />
          Back
        </button>
        <h3 className="font-semibold text-white text-lg">Reset your password</h3>
        <p className="text-white/50 text-sm mt-1">
          Enter your email and we'll send you a reset link.
        </p>
      </div>

      <div>
        <label className="label">Email</label>
        <div className="relative">
          <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30" />
          <input
            type="email"
            placeholder="you@example.com"
            value={email}
            onChange={e => { setEmail(e.target.value); setError('') }}
            className={`input-field pl-10 ${error ? 'border-brand-pink/60' : ''}`}
            autoComplete="email"
            autoCapitalize="none"
          />
        </div>
        {error && <p className="text-brand-pink text-xs mt-1.5">{error}</p>}
      </div>

      <Button type="submit" variant="primary" size="xl" fullWidth loading={loading}>
        Send Reset Link
      </Button>
    </form>
  )
}
