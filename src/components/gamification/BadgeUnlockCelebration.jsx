import { useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import confetti from 'canvas-confetti'
import { useGame } from '../../context/GameContext'
import Button from '../ui/Button'

export default function BadgeUnlockCelebration() {
  const { pendingBadge, setPendingBadge } = useGame()
  const hasRun = useRef(false)

  useEffect(() => {
    if (pendingBadge && !hasRun.current) {
      hasRun.current = true
      // Burst confetti
      const fire = (particleRatio, opts) => {
        confetti({
          origin: { y: 0.5 },
          disableForReducedMotion: true,
          ...opts,
          particleCount: Math.floor(200 * particleRatio),
        })
      }
      fire(0.25, { spread: 26, startVelocity: 55 })
      fire(0.2,  { spread: 60 })
      fire(0.35, { spread: 100, decay: 0.91, scalar: 0.8 })
      fire(0.1,  { spread: 120, startVelocity: 25, decay: 0.92, scalar: 1.2 })
      fire(0.1,  { spread: 120, startVelocity: 45 })
    }

    if (!pendingBadge) hasRun.current = false
  }, [pendingBadge])

  const dismiss = () => setPendingBadge(null)

  return (
    <AnimatePresence>
      {pendingBadge && (
        <>
          {/* Backdrop */}
          <motion.div
            className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={dismiss}
          />

          {/* Card */}
          <div className="fixed inset-0 z-50 flex items-center justify-center p-6 pointer-events-none">
            <motion.div
              className="pointer-events-auto w-full max-w-xs"
              initial={{ scale: 0.5, opacity: 0, y: 40 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.8, opacity: 0, y: 20 }}
              transition={{ type: 'spring', stiffness: 300, damping: 22 }}
            >
              <div className="bg-bg-surface border border-brand-gold/30 rounded-3xl p-8 text-center relative overflow-hidden">
                {/* Gold glow */}
                <div className="absolute inset-0 bg-gradient-to-b from-brand-gold/10 to-transparent pointer-events-none" />

                <p className="text-xs font-bold text-brand-gold uppercase tracking-widest mb-4">
                  🎉 Badge Unlocked!
                </p>

                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: 'spring', stiffness: 400, damping: 15, delay: 0.15 }}
                  className="text-7xl mb-4"
                >
                  {pendingBadge.icon}
                </motion.div>

                <h2 className="font-display font-bold text-2xl text-white mb-2">
                  {pendingBadge.name}
                </h2>
                <p className="text-white/50 text-sm mb-1">{pendingBadge.desc}</p>
                <p className="text-brand-gold text-sm font-semibold mb-6">
                  +{pendingBadge.xpReward} XP bonus
                </p>

                <Button variant="primary" size="lg" fullWidth onClick={dismiss}>
                  Awesome! 🚀
                </Button>
              </div>
            </motion.div>
          </div>
        </>
      )}
    </AnimatePresence>
  )
}
