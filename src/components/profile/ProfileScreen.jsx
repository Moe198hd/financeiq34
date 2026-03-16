import { LogOut, ChevronRight, Crown } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import { useGame } from '../../context/GameContext'
import { BADGES } from '../../data/badges'
import { getLevelInfo, getLevelProgress } from '../../data/levels'
import toast from 'react-hot-toast'

export default function ProfileScreen() {
  const navigate = useNavigate()
  const { profile, signOut } = useAuth()
  const { xp, streak, longestStreak, earnedBadges, isPremium } = useGame()

  const levelInfo = getLevelInfo(xp)
  const progress = getLevelProgress(xp)

  const handleSignOut = async () => {
    try {
      await signOut()
    } catch {
      toast.error('Sign out failed')
    }
  }

  const stats = [
    { label: 'XP Earned', value: xp.toLocaleString(), icon: '⚡' },
    { label: 'Level', value: levelInfo.level, icon: '🎯' },
    { label: 'Streak', value: `${streak}d`, icon: '🔥' },
    { label: 'Best Streak', value: `${longestStreak}d`, icon: '🏅' },
  ]

  return (
    <div className="screen-padding space-y-6">
      {/* Header */}
      <div className="pt-2">
        <h1 className="font-display font-bold text-2xl text-white">Profile</h1>
      </div>

      {/* Avatar & name */}
      <div className="flex items-center gap-4 bg-bg-card border border-border-light rounded-3xl p-5">
        <div className="w-16 h-16 rounded-2xl bg-brand-purple/20 border border-brand-purple/30 flex items-center justify-center text-3xl">
          {profile?.avatar_emoji ?? '🧑‍💼'}
        </div>
        <div className="flex-1">
          <div className="font-semibold text-white text-lg leading-tight">
            {profile?.display_name ?? 'Finance Student'}
          </div>
          <div className="text-white/40 text-sm mt-0.5">{levelInfo.name}</div>
          <div className="mt-2 h-1.5 bg-bg-surface rounded-full overflow-hidden">
            <div
              className="h-full rounded-full bg-gradient-to-r from-brand-purple to-brand-cyan transition-all"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>
        {isPremium && (
          <div className="flex items-center gap-1 bg-brand-gold/15 border border-brand-gold/30 rounded-xl px-2 py-1">
            <Crown className="w-3.5 h-3.5 text-brand-gold" />
            <span className="text-brand-gold text-xs font-bold">PRO</span>
          </div>
        )}
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 gap-3">
        {stats.map(s => (
          <div key={s.label} className="bg-bg-surface border border-border rounded-2xl p-4 text-center">
            <div className="text-2xl mb-1">{s.icon}</div>
            <div className="font-display font-bold text-xl text-white">{s.value}</div>
            <div className="text-white/40 text-xs mt-0.5">{s.label}</div>
          </div>
        ))}
      </div>

      {/* Badges */}
      <div>
        <p className="section-title">Badges ({earnedBadges.length}/{BADGES.length})</p>
        <div className="grid grid-cols-3 gap-3">
          {BADGES.map(badge => {
            const earned = earnedBadges.includes(badge.id)
            return (
              <div
                key={badge.id}
                className={`flex flex-col items-center gap-1.5 p-3 rounded-2xl border text-center transition-all ${
                  earned
                    ? 'bg-brand-gold/8 border-brand-gold/25'
                    : 'bg-bg-surface border-border opacity-30'
                }`}
              >
                <span className="text-2xl">{badge.icon}</span>
                <span className={`text-[10px] font-semibold leading-tight ${earned ? 'text-white/70' : 'text-white/20'}`}>
                  {badge.name}
                </span>
              </div>
            )
          })}
        </div>
      </div>

      {/* Premium upsell (if not premium) */}
      {!isPremium && (
        <button
          onClick={() => navigate('/premium')}
          className="w-full bg-gradient-to-r from-brand-gold/10 to-brand-orange/10 border border-brand-gold/25 rounded-2xl p-4 flex items-center gap-3 active:scale-[0.98] transition-transform text-left"
        >
          <div className="w-10 h-10 rounded-xl bg-brand-gold/20 flex items-center justify-center">
            <Crown className="w-5 h-5 text-brand-gold" />
          </div>
          <div className="flex-1">
            <div className="font-semibold text-brand-gold text-sm">Upgrade to Premium</div>
            <div className="text-white/40 text-xs mt-0.5">Unlimited quizzes + exclusive features</div>
          </div>
          <ChevronRight className="w-4 h-4 text-white/30" />
        </button>
      )}

      {/* Sign out */}
      <button
        onClick={handleSignOut}
        className="w-full flex items-center justify-center gap-2 py-4 rounded-2xl border border-brand-pink/20 text-brand-pink/80 hover:text-brand-pink hover:bg-brand-pink/5 transition-all text-sm font-semibold active:scale-[0.98]"
      >
        <LogOut className="w-4 h-4" />
        Sign Out
      </button>
    </div>
  )
}
