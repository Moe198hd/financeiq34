import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronRight, Check } from 'lucide-react'
import { useAuth } from '../../context/AuthContext'
import Button from '../ui/Button'
import toast from 'react-hot-toast'

const GOALS = [
  { id: 'emergency_fund',   icon: '💰', label: 'Build an emergency fund' },
  { id: 'investing',        icon: '📈', label: 'Start investing' },
  { id: 'credit_score',     icon: '💳', label: 'Improve my credit score' },
  { id: 'big_purchase',     icon: '🏠', label: 'Save for a big purchase' },
  { id: 'finance_basics',   icon: '📚', label: 'Learn finance basics' },
  { id: 'exam_prep',        icon: '🎓', label: 'Prep for a finance exam' },
]

const SLIDES = [
  {
    id: 'welcome',
    emoji: '💹',
    emojiSize: 'text-7xl',
    title: 'Welcome to FinanceIQ',
    subtitle: 'The gamified finance app built for the next generation of money masters.',
    features: [
      { icon: '🧠', text: 'Real exam-level questions' },
      { icon: '🏆', text: 'Earn XP, badges & level up' },
      { icon: '🔥', text: 'Keep your daily streak alive' },
    ],
  },
  {
    id: 'how',
    emoji: '⚡',
    emojiSize: 'text-7xl',
    title: 'How It Works',
    subtitle: 'Short quizzes, big knowledge. Each topic has 5 challenging questions.',
    features: [
      { icon: '⏱️', text: '30 seconds per question — think fast' },
      { icon: '💡', text: 'Detailed explanations after every answer' },
      { icon: '📊', text: 'Track your weak spots and improve' },
    ],
  },
  {
    id: 'goals',
    emoji: '🎯',
    emojiSize: 'text-6xl',
    title: "What's your goal?",
    subtitle: 'Pick everything that applies. We\'ll personalize your experience.',
    isGoalPicker: true,
  },
  {
    id: 'ready',
    emoji: '🚀',
    emojiSize: 'text-7xl',
    title: "You're all set!",
    subtitle: null, // dynamically rendered with name
    features: [
      { icon: '🎁', text: 'Your first quiz is ready to unlock' },
      { icon: '🏅', text: '6 badges waiting to be earned' },
      { icon: '🌍', text: 'Compete on the global leaderboard' },
    ],
  },
]

const slideVariants = {
  enter: (dir) => ({ x: dir > 0 ? '60%' : '-60%', opacity: 0 }),
  center: { x: 0, opacity: 1 },
  exit: (dir) => ({ x: dir < 0 ? '60%' : '-60%', opacity: 0 }),
}

export default function OnboardingFlow() {
  const { profile, updateProfile } = useAuth()
  const [step, setStep] = useState(0)
  const [direction, setDirection] = useState(1)
  const [selectedGoals, setSelectedGoals] = useState([])
  const [saving, setSaving] = useState(false)

  const slide = SLIDES[step]
  const isLast = step === SLIDES.length - 1
  const firstName = profile?.display_name?.split(' ')[0] ?? 'there'

  const toggleGoal = (id) => {
    setSelectedGoals(prev =>
      prev.includes(id) ? prev.filter(g => g !== id) : [...prev, id]
    )
  }

  const goNext = () => {
    if (step < SLIDES.length - 1) {
      setDirection(1)
      setStep(s => s + 1)
    }
  }

  const goPrev = () => {
    if (step > 0) {
      setDirection(-1)
      setStep(s => s - 1)
    }
  }

  const handleFinish = async () => {
    setSaving(true)
    try {
      await updateProfile({
        onboarding_complete: true,
        goals: selectedGoals,
        last_active: new Date().toISOString(),
        streak: 1,
      })
      // Navigation handled by App.jsx reacting to profile change
    } catch (err) {
      toast.error('Something went wrong. Please try again.')
      setSaving(false)
    }
  }

  return (
    <div className="min-h-screen bg-bg flex flex-col overflow-hidden relative">
      {/* Background ambient */}
      <div className="absolute top-0 left-0 right-0 h-[50vh] bg-gradient-to-b from-brand-purple/10 to-transparent pointer-events-none" />

      <div className="flex-1 flex flex-col max-w-[430px] mx-auto w-full">
        {/* Progress dots */}
        <div className="flex items-center justify-between px-5 pt-14 pb-6">
          <button
            onClick={goPrev}
            className={`text-white/40 hover:text-white/70 transition-colors text-sm font-medium ${step === 0 ? 'invisible' : ''}`}
          >
            ← Back
          </button>
          <div className="flex gap-2">
            {SLIDES.map((_, i) => (
              <div
                key={i}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  i === step
                    ? 'w-6 bg-brand-purple'
                    : i < step
                    ? 'w-3 bg-brand-purple/40'
                    : 'w-3 bg-white/10'
                }`}
              />
            ))}
          </div>
          <div className="text-white/30 text-sm w-10 text-right">
            {step + 1}/{SLIDES.length}
          </div>
        </div>

        {/* Slide content */}
        <div className="flex-1 overflow-hidden px-5">
          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={slide.id}
              custom={direction}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ type: 'spring', stiffness: 300, damping: 30 }}
              className="h-full flex flex-col"
            >
              {/* Emoji */}
              <div className="flex justify-center mb-6">
                <motion.div
                  initial={{ scale: 0.5, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ type: 'spring', stiffness: 300, damping: 20, delay: 0.1 }}
                  className={`${slide.emojiSize} leading-none animate-float`}
                >
                  {slide.emoji}
                </motion.div>
              </div>

              {/* Title */}
              <motion.h1
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.15 }}
                className="font-display font-bold text-3xl text-white text-center tracking-tight leading-tight mb-3"
              >
                {slide.id === 'ready' ? `You're all set, ${firstName}!` : slide.title}
              </motion.h1>

              {/* Subtitle */}
              {slide.id !== 'ready' && slide.subtitle && (
                <motion.p
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                  className="text-white/50 text-center text-base leading-relaxed mb-8"
                >
                  {slide.subtitle}
                </motion.p>
              )}
              {slide.id === 'ready' && (
                <motion.p
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                  className="text-white/50 text-center text-base leading-relaxed mb-8"
                >
                  Your financial journey starts now. Let's turn knowledge into power.
                </motion.p>
              )}

              {/* Features list */}
              {slide.features && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.25 }}
                  className="space-y-3 mb-4"
                >
                  {slide.features.map((f, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, x: -16 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.3 + i * 0.08 }}
                      className="flex items-center gap-3 bg-bg-card border border-border-light rounded-2xl px-4 py-3.5"
                    >
                      <span className="text-2xl">{f.icon}</span>
                      <span className="text-white/80 text-sm font-medium">{f.text}</span>
                    </motion.div>
                  ))}
                </motion.div>
              )}

              {/* Goal picker */}
              {slide.isGoalPicker && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.25 }}
                  className="grid grid-cols-2 gap-3 mb-4"
                >
                  {GOALS.map((goal, i) => {
                    const selected = selectedGoals.includes(goal.id)
                    return (
                      <motion.button
                        key={goal.id}
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.3 + i * 0.05 }}
                        onClick={() => toggleGoal(goal.id)}
                        className={`flex flex-col items-start gap-2 p-4 rounded-2xl border transition-all duration-200 text-left active:scale-95 ${
                          selected
                            ? 'bg-brand-purple/15 border-brand-purple/50'
                            : 'bg-bg-card border-border-light'
                        }`}
                      >
                        <div className="flex items-center justify-between w-full">
                          <span className="text-2xl">{goal.icon}</span>
                          {selected && (
                            <div className="w-5 h-5 rounded-full bg-brand-purple flex items-center justify-center">
                              <Check className="w-3 h-3 text-white" />
                            </div>
                          )}
                        </div>
                        <span className={`text-sm font-medium leading-tight ${selected ? 'text-white' : 'text-white/60'}`}>
                          {goal.label}
                        </span>
                      </motion.button>
                    )
                  })}
                </motion.div>
              )}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Bottom CTA */}
        <div className="px-5 pb-10 pt-4">
          {isLast ? (
            <Button
              variant="success"
              size="xl"
              fullWidth
              loading={saving}
              onClick={handleFinish}
            >
              Start Learning →
            </Button>
          ) : (
            <Button variant="primary" size="xl" fullWidth onClick={goNext}>
              {step === SLIDES.length - 2 ? 'Almost there →' : 'Continue →'}
            </Button>
          )}

          {slide.isGoalPicker && selectedGoals.length === 0 && (
            <p className="text-center text-white/30 text-xs mt-3">
              Skip to continue without selecting goals
            </p>
          )}
        </div>
      </div>
    </div>
  )
}
