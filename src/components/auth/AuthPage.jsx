import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { CheckCircle2 } from 'lucide-react'
import LoginForm from './LoginForm'
import SignupForm from './SignupForm'
import ResetPasswordForm from './ResetPasswordForm'

const TAB_LOGIN = 'login'
const TAB_SIGNUP = 'signup'
const VIEW_RESET = 'reset'
const VIEW_EMAIL_SENT = 'email_sent'

export default function AuthPage() {
  const [tab, setTab] = useState(TAB_LOGIN)
  const [view, setView] = useState(null) // null | 'reset' | 'email_sent'
  const [sentEmail, setSentEmail] = useState('')

  const handleSignupSuccess = (email) => {
    setSentEmail(email)
    setView(VIEW_EMAIL_SENT)
  }

  const showReset = () => setView(VIEW_RESET)
  const showLogin = () => { setView(null); setTab(TAB_LOGIN) }

  return (
    <div className="min-h-screen bg-bg flex flex-col items-center justify-center p-5 relative overflow-hidden">
      {/* Ambient blobs */}
      <div className="absolute top-[-100px] left-[-80px] w-[300px] h-[300px] rounded-full bg-brand-purple/10 blur-[80px] pointer-events-none" />
      <div className="absolute bottom-[-80px] right-[-60px] w-[260px] h-[260px] rounded-full bg-brand-cyan/10 blur-[80px] pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] rounded-full bg-brand-purple/5 blur-[100px] pointer-events-none" />

      <div className="w-full max-w-sm relative z-10">
        {/* Logo */}
        <motion.div
          className="text-center mb-8"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-3xl bg-bg-card border border-border-light text-4xl mb-4 shadow-2xl shadow-brand-purple/20 animate-float">
            💹
          </div>
          <h1 className="font-display font-bold text-3xl text-white tracking-tight">FinanceIQ</h1>
          <p className="text-white/40 text-sm mt-1">Master money. One quiz at a time.</p>
        </motion.div>

        {/* Card */}
        <motion.div
          className="bg-bg-surface border border-border rounded-3xl overflow-hidden shadow-2xl"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          {/* Email sent confirmation */}
          {view === VIEW_EMAIL_SENT && (
            <div className="p-6 text-center space-y-4">
              <div className="flex justify-center">
                <div className="w-16 h-16 rounded-full bg-brand-green/10 border border-brand-green/30 flex items-center justify-center animate-pop-in">
                  <CheckCircle2 className="w-8 h-8 text-brand-green" />
                </div>
              </div>
              <div>
                <h2 className="font-semibold text-white text-xl">Check your email!</h2>
                <p className="text-white/50 text-sm mt-2 leading-relaxed">
                  We sent a confirmation link to{' '}
                  <span className="text-white/80 font-medium">{sentEmail}</span>.
                  Click it to activate your account.
                </p>
              </div>
              <div className="pt-2">
                <button
                  onClick={showLogin}
                  className="text-brand-purple text-sm font-semibold hover:text-brand-cyan transition-colors"
                >
                  ← Back to sign in
                </button>
              </div>
            </div>
          )}

          {/* Reset password */}
          {view === VIEW_RESET && (
            <div className="p-6">
              <ResetPasswordForm onBack={showLogin} />
            </div>
          )}

          {/* Login / Signup tabs */}
          {!view && (
            <>
              {/* Tab bar */}
              <div className="flex border-b border-border">
                {[TAB_LOGIN, TAB_SIGNUP].map(t => (
                  <button
                    key={t}
                    onClick={() => setTab(t)}
                    className={`flex-1 py-4 text-sm font-semibold transition-all duration-200 relative ${
                      tab === t ? 'text-white' : 'text-white/40 hover:text-white/60'
                    }`}
                  >
                    {t === TAB_LOGIN ? 'Sign In' : 'Create Account'}
                    {tab === t && (
                      <motion.div
                        layoutId="tab-indicator"
                        className="absolute bottom-0 inset-x-0 h-0.5 bg-gradient-to-r from-brand-purple to-brand-cyan"
                      />
                    )}
                  </button>
                ))}
              </div>

              <div className="p-6">
                <AnimatePresence mode="wait">
                  {tab === TAB_LOGIN ? (
                    <motion.div
                      key="login"
                      initial={{ opacity: 0, x: -16 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: 16 }}
                      transition={{ duration: 0.2 }}
                    >
                      <LoginForm onForgotPassword={showReset} />
                    </motion.div>
                  ) : (
                    <motion.div
                      key="signup"
                      initial={{ opacity: 0, x: 16 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -16 }}
                      transition={{ duration: 0.2 }}
                    >
                      <SignupForm onSuccess={handleSignupSuccess} />
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </>
          )}
        </motion.div>

        {/* Footer */}
        <p className="text-center text-white/20 text-xs mt-6">
          FinanceIQ © {new Date().getFullYear()} · Built for the next generation
        </p>
      </div>
    </div>
  )
}
