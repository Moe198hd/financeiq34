import { Crown, Check, ArrowLeft } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { useState } from 'react'
import Button from '../ui/Button'

const FEATURES = [
  { free: true,  label: '10 questions per day' },
  { free: false, label: 'Unlimited daily questions' },
  { free: false, label: 'Timed challenge mode' },
  { free: false, label: 'Hint system (2 free/day → unlimited)' },
  { free: false, label: 'Weekly progress email summaries' },
  { free: false, label: 'Exclusive premium badges' },
  { free: false, label: 'Offline mode' },
  { free: true,  label: 'Leaderboard access' },
  { free: true,  label: 'Daily challenge' },
  { free: true,  label: 'All 5 topics' },
]

export default function PremiumPage() {
  const navigate = useNavigate()
  const [plan, setPlan] = useState('year')

  return (
    <div className="screen-padding space-y-6">
      <div className="flex items-center gap-3 pt-2">
        <button onClick={() => navigate(-1)} className="text-white/40 hover:text-white transition-colors">
          <ArrowLeft className="w-5 h-5" />
        </button>
        <h1 className="font-display font-bold text-2xl text-white">Go Premium</h1>
      </div>

      {/* Hero */}
      <div className="bg-gradient-to-br from-brand-gold/15 to-brand-orange/10 border border-brand-gold/25 rounded-3xl p-6 text-center">
        <div className="w-16 h-16 rounded-2xl bg-brand-gold/20 border border-brand-gold/30 flex items-center justify-center mx-auto mb-4">
          <Crown className="w-8 h-8 text-brand-gold" />
        </div>
        <h2 className="font-display font-bold text-2xl text-white mb-2">FinanceIQ Premium</h2>
        <p className="text-white/50 text-sm">Unlock everything. Learn faster. Win the leaderboard.</p>
      </div>

      {/* Plan Toggle */}
      <div className="bg-bg-surface border border-border rounded-2xl p-1.5 flex gap-1.5">
        {[
          { id: 'month', label: 'Monthly', price: '$4.99/mo' },
          { id: 'year',  label: 'Annual',  price: '$29.99/yr', badge: 'Save 50%' },
        ].map(p => (
          <button
            key={p.id}
            onClick={() => setPlan(p.id)}
            className={`flex-1 py-3 px-4 rounded-xl text-sm font-semibold transition-all relative ${
              plan === p.id
                ? 'bg-brand-gold text-black shadow-lg'
                : 'text-white/50 hover:text-white'
            }`}
          >
            {p.label}
            <div className={`text-xs font-normal mt-0.5 ${plan === p.id ? 'text-black/60' : 'text-white/30'}`}>
              {p.price}
            </div>
            {p.badge && (
              <div className={`absolute -top-2 right-2 text-[9px] font-bold px-1.5 py-0.5 rounded-full ${
                plan === p.id ? 'bg-black/20 text-black/80' : 'bg-brand-green text-black'
              }`}>
                {p.badge}
              </div>
            )}
          </button>
        ))}
      </div>

      {/* Features */}
      <div className="space-y-2">
        <p className="section-title">What you get</p>
        {FEATURES.map((f, i) => (
          <div
            key={i}
            className={`flex items-center gap-3 py-3 border-b border-border/50 last:border-0 ${!f.free ? '' : 'opacity-60'}`}
          >
            <div className={`w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 ${
              f.free ? 'bg-white/10' : 'bg-brand-green/20'
            }`}>
              <Check className={`w-3 h-3 ${f.free ? 'text-white/40' : 'text-brand-green'}`} />
            </div>
            <span className={`text-sm ${f.free ? 'text-white/50' : 'text-white/80'}`}>
              {f.label}
              {!f.free && <span className="ml-2 text-xs text-brand-gold font-semibold">PREMIUM</span>}
            </span>
          </div>
        ))}
      </div>

      {/* CTA */}
      <div className="space-y-3 pb-4">
        <Button variant="primary" size="xl" fullWidth className="bg-gradient-to-r from-brand-gold to-brand-orange text-black font-bold">
          <Crown className="w-4 h-4" />
          {plan === 'year' ? 'Start for $29.99/year' : 'Start for $4.99/month'}
        </Button>
        <p className="text-center text-white/25 text-xs">
          Cancel anytime · Secure payment · 7-day free trial
        </p>
      </div>
    </div>
  )
}
