import { useState } from 'react'
import { motion } from 'framer-motion'
import { Lock, Eye, EyeOff, CheckCircle2 } from 'lucide-react'
import { useAuth } from '../../context/AuthContext'
import { useNavigate } from 'react-router-dom'
import Button from '../ui/Button'

export default function UpdatePasswordPage() {
  const { updatePassword, passwordRecovery } = useAuth()
  const navigate = useNavigate()
  const [password, setPassword] = useState('')
  const [confirm, setConfirm] = useState('')
  const [showPass, setShowPass] = useState(false)
  const [loading, setLoading] = useState(false)
  const [done, setDone] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (password.length < 8) { setError('Password must be at least 8 characters'); return }
    if (password !== confirm) { setError("Passwords don't match"); return }
    setLoading(true)
    try {
      await updatePassword(password)
      setDone(true)
    } catch (err) {
      setError(err.message ?? 'Failed to update password')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-bg flex flex-col items-center justify-center p-5">
      <div className="w-full max-w-sm">
        <motion.div
          className="bg-bg-surface border border-border rounded-3xl p-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          {done ? (
            <div className="text-center py-4 space-y-4">
              <div className="flex justify-center">
                <div className="w-16 h-16 rounded-full bg-brand-green/10 border border-brand-green/30 flex items-center justify-center">
                  <CheckCircle2 className="w-8 h-8 text-brand-green" />
                </div>
              </div>
              <div>
                <h3 className="font-semibold text-white text-xl">Password updated!</h3>
                <p className="text-white/50 text-sm mt-1">You're all set. Redirecting you in…</p>
              </div>
              <Button variant="primary" size="lg" fullWidth onClick={() => navigate('/')}>
                Continue to App
              </Button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="text-center mb-2">
                <h2 className="font-display font-bold text-xl text-white">Set new password</h2>
                <p className="text-white/40 text-sm mt-1">Choose a strong password for your account.</p>
              </div>

              <div>
                <label className="label">New Password</label>
                <div className="relative">
                  <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30" />
                  <input
                    type={showPass ? 'text' : 'password'}
                    placeholder="Minimum 8 characters"
                    value={password}
                    onChange={e => { setPassword(e.target.value); setError('') }}
                    className="input-field pl-10 pr-11"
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
              </div>

              <div>
                <label className="label">Confirm Password</label>
                <div className="relative">
                  <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30" />
                  <input
                    type={showPass ? 'text' : 'password'}
                    placeholder="Repeat new password"
                    value={confirm}
                    onChange={e => { setConfirm(e.target.value); setError('') }}
                    className={`input-field pl-10 ${error ? 'border-brand-pink/60' : ''}`}
                    autoComplete="new-password"
                  />
                </div>
                {error && <p className="text-brand-pink text-xs mt-1.5">{error}</p>}
              </div>

              <Button type="submit" variant="primary" size="xl" fullWidth loading={loading}>
                Update Password
              </Button>
            </form>
          )}
        </motion.div>
      </div>
    </div>
  )
}
