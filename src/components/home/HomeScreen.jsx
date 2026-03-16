import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Flame, Zap, ChevronRight, Lock, CheckCircle, Star } from 'lucide-react'
import { useAuth } from '../../context/AuthContext'
import { useGame } from '../../context/GameContext'
import { LESSONS, DAILY_CHALLENGE } from '../../data/lessons'
import { BADGES } from '../../data/badges'
import { getLevelInfo, getLevelProgress, getXpToNextLevel } from '../../data/levels'

// ── Sub-components ──────────────────────────────────────────────────────────

function LevelCard({ xp, level, streak }) {
  const levelInfo = getLevelInfo(xp)
  const progress = getLevelProgress(xp)
  const toNext = getXpToNextLevel(xp)

  return (
    <div className="bg-bg-card border border-border-light rounded-3xl p-5 relative overflow-hidden">
      {/* Glow */}
      <div className="absolute top-0 right-0 w-40 h-40 bg-brand-purple/15 rounded-full blur-3xl pointer-events-none" />

      <div className="flex items-start justify-between mb-4 relative">
        <div>
          <p className="text-xs font-semibold text-white/30 uppercase tracking-widest mb-1">
            Your Level
          </p>
          <div className="flex items-baseline gap-2">
            <span className="font-display font-black text-4xl text-brand-purple">
              {levelInfo.level}
            </span>
            <span className="text-white/60 text-sm font-medium">{levelInfo.name}</span>
          </div>
        </div>

        <div className="flex gap-3">
          <div className="flex flex-col items-center gap-0.5 bg-bg-surface/80 border border-border rounded-2xl px-3 py-2">
            <Flame className="w-4 h-4 text-brand-orange" />
            <span className="text-xs font-bold text-brand-orange">{streak}</span>
          </div>
          <div className="flex flex-col items-center gap-0.5 bg-bg-surface/80 border border-border rounded-2xl px-3 py-2">
            <Zap className="w-4 h-4 text-brand-gold" />
            <span className="text-xs font-bold text-brand-gold">{xp.toLocaleString()}</span>
          </div>
        </div>
      </div>

      {/* XP Bar */}
      <div className="space-y-1.5">
        <div className="flex justify-between text-xs text-white/30">
          <span>Progress to Level {levelInfo.level + 1}</span>
          {toNext > 0 && <span>{toNext} XP to go</span>}
        </div>
        <div className="h-2 bg-bg-surface rounded-full overflow-hidden">
          <motion.div
            className="h-full rounded-full bg-gradient-to-r from-brand-purple to-brand-cyan"
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
            transition={{ duration: 1, delay: 0.3, ease: 'easeOut' }}
          />
        </div>
      </div>
    </div>
  )
}

function DailyChallengeBanner({ onPress }) {
  return (
    <motion.button
      onClick={onPress}
      className="w-full bg-gradient-to-r from-brand-gold/15 to-brand-orange/15 border border-brand-gold/25 rounded-2xl p-4 flex items-center gap-3 active:scale-[0.98] transition-transform text-left"
      whileTap={{ scale: 0.98 }}
    >
      <div className="w-12 h-12 rounded-2xl bg-brand-gold/20 flex items-center justify-center text-2xl flex-shrink-0">
        ⭐
      </div>
      <div className="flex-1 min-w-0">
        <div className="font-semibold text-brand-gold text-sm">Daily Challenge</div>
        <div className="text-white/50 text-xs mt-0.5">+75 XP bonus · Resets midnight</div>
      </div>
      <div className="flex items-center gap-1 bg-brand-gold/20 rounded-xl px-2.5 py-1.5">
        <Star className="w-3.5 h-3.5 text-brand-gold" fill="currentColor" />
        <span className="text-brand-gold text-xs font-bold">75</span>
      </div>
    </motion.button>
  )
}

function LessonCard({ lesson, progress, index, onPress }) {
  const done = progress?.completed
  const bestScore = progress?.best_score ?? 0
  const total = lesson.questions.length
  const pct = done ? Math.round((bestScore / total) * 100) : 0

  return (
    <motion.button
      onClick={onPress}
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.05 * index, duration: 0.3 }}
      className="w-full flex items-center gap-4 bg-bg-surface border border-border rounded-2xl p-4 text-left active:scale-[0.98] transition-all duration-200 hover:border-border-light group"
      style={{ borderColor: done ? `${lesson.color}30` : undefined }}
    >
      {/* Icon */}
      <div
        className="w-12 h-12 rounded-2xl flex items-center justify-center text-2xl flex-shrink-0 border"
        style={{
          background: `${lesson.color}15`,
          borderColor: `${lesson.color}30`,
        }}
      >
        {lesson.icon}
      </div>

      {/* Text */}
      <div className="flex-1 min-w-0">
        <div className="font-semibold text-white text-sm">{lesson.title}</div>
        <div className="text-white/40 text-xs mt-0.5">{lesson.description}</div>
        {done && (
          <div className="flex items-center gap-1.5 mt-1.5">
            <div className="h-1 flex-1 bg-bg-card rounded-full overflow-hidden max-w-[80px]">
              <div
                className="h-full rounded-full"
                style={{ width: `${pct}%`, background: lesson.color }}
              />
            </div>
            <span className="text-[11px] font-semibold" style={{ color: lesson.color }}>
              {pct}%
            </span>
          </div>
        )}
        {!done && (
          <div className="text-xs text-white/30 mt-0.5">
            {lesson.questions.length} questions · +{lesson.xpReward} XP
          </div>
        )}
      </div>

      {/* Status */}
      <div className="flex-shrink-0">
        {done ? (
          <CheckCircle className="w-5 h-5" style={{ color: lesson.color }} />
        ) : (
          <ChevronRight className="w-5 h-5 text-white/20 group-hover:text-white/40 transition-colors" />
        )}
      </div>
    </motion.button>
  )
}

function BadgesRow({ earnedBadges }) {
  const visible = BADGES.slice(0, 6)
  return (
    <div className="flex gap-2 overflow-x-auto pb-1 -mx-5 px-5 scrollbar-none">
      {visible.map(badge => {
        const earned = earnedBadges.includes(badge.id)
        return (
          <div
            key={badge.id}
            className={`flex-shrink-0 flex flex-col items-center gap-1.5 p-3 rounded-2xl border transition-all ${
              earned
                ? 'bg-brand-gold/8 border-brand-gold/25'
                : 'bg-bg-surface border-border opacity-35'
            }`}
            style={{ minWidth: 72 }}
          >
            <span className="text-2xl">{badge.icon}</span>
            <span className={`text-[10px] font-semibold text-center leading-tight ${earned ? 'text-white/70' : 'text-white/30'}`}>
              {badge.name}
            </span>
          </div>
        )
      })}
    </div>
  )
}

// ── Main Screen ──────────────────────────────────────────────────────────────

export default function HomeScreen() {
  const navigate = useNavigate()
  const { profile } = useAuth()
  const { lessonProgress, earnedBadges, xp, streak } = useGame()

  const firstName = profile?.display_name?.split(' ')[0] ?? 'there'
  const hour = new Date().getHours()
  const greeting =
    hour < 12 ? 'Good morning' : hour < 17 ? 'Good afternoon' : 'Good evening'

  return (
    <div className="screen-padding space-y-6">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-start justify-between pt-2"
      >
        <div>
          <p className="text-white/40 text-sm">{greeting},</p>
          <h1 className="font-display font-bold text-2xl text-white leading-tight">
            {firstName} 👋
          </h1>
        </div>
        <div className="w-10 h-10 rounded-2xl bg-bg-card border border-border-light flex items-center justify-center text-xl">
          💹
        </div>
      </motion.div>

      {/* Level Card */}
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.05 }}>
        <LevelCard xp={xp} level={getLevelInfo(xp).level} streak={streak} />
      </motion.div>

      {/* Daily Challenge */}
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
        <DailyChallengeBanner onPress={() => navigate('/quiz/daily')} />
      </motion.div>

      {/* Lessons */}
      <div>
        <p className="section-title">Topics</p>
        <div className="space-y-3">
          {LESSONS.map((lesson, i) => (
            <LessonCard
              key={lesson.id}
              lesson={lesson}
              progress={lessonProgress[lesson.id]}
              index={i}
              onPress={() => navigate(`/quiz/${lesson.id}`)}
            />
          ))}
        </div>
      </div>

      {/* Badges */}
      <div>
        <div className="flex items-center justify-between mb-3">
          <p className="section-title mb-0">Badges</p>
          <button
            onClick={() => navigate('/profile')}
            className="text-xs text-brand-purple hover:text-brand-cyan transition-colors font-medium"
          >
            View all →
          </button>
        </div>
        <BadgesRow earnedBadges={earnedBadges} />
      </div>
    </div>
  )
}
