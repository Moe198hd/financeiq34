import { motion, AnimatePresence } from 'framer-motion'
import { useGame } from '../../context/GameContext'
import Button from '../ui/Button'

export default function LevelUpModal() {
  const { pendingLevelUp, setPendingLevelUp } = useGame()

  const dismiss = () => setPendingLevelUp(null)

  return (
    <AnimatePresence>
      {pendingLevelUp && (
        <>
          <motion.div
            className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={dismiss}
          />

          <div className="fixed inset-0 z-50 flex items-center justify-center p-6 pointer-events-none">
            <motion.div
              className="pointer-events-auto w-full max-w-xs"
              initial={{ scale: 0.5, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              transition={{ type: 'spring', stiffness: 280, damping: 22 }}
            >
              <div className="bg-bg-surface border border-brand-purple/40 rounded-3xl p-8 text-center relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-b from-brand-purple/15 to-transparent pointer-events-none" />

                <p className="text-xs font-bold text-brand-purple uppercase tracking-widest mb-4">
                  ⬆️ Level Up!
                </p>

                <motion.div
                  initial={{ scale: 0, rotate: -180 }}
                  animate={{ scale: 1, rotate: 0 }}
                  transition={{ type: 'spring', stiffness: 300, damping: 18, delay: 0.1 }}
                  className="font-display font-black text-7xl gradient-text mb-4"
                >
                  {pendingLevelUp.level}
                </motion.div>

                <h2 className="font-display font-bold text-2xl text-white mb-2">
                  {pendingLevelUp.name}
                </h2>
                <p className="text-white/40 text-sm mb-6">
                  You've reached Level {pendingLevelUp.level}. Keep crushing it!
                </p>

                <Button variant="primary" size="lg" fullWidth onClick={dismiss}>
                  Let's go! ⚡
                </Button>
              </div>
            </motion.div>
          </div>
        </>
      )}
    </AnimatePresence>
  )
}
