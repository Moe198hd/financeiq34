import { useEffect } from 'react'
import { useGame } from '../../context/GameContext'
import toast from 'react-hot-toast'

// Listens for pendingXP and shows a styled toast, then clears it
export default function XPGainToast() {
  const { pendingXP, setPendingXP } = useGame()

  useEffect(() => {
    if (!pendingXP) return

    toast.custom(
      (t) => (
        <div
          className={`${t.visible ? 'animate-slide-up' : 'opacity-0'} flex items-center gap-2 bg-[#1A1A2E] border border-brand-gold/30 rounded-2xl px-4 py-3 shadow-lg`}
        >
          <span className="text-xl">⚡</span>
          <span className="text-brand-gold font-bold text-sm">+{pendingXP.amount} XP</span>
          {pendingXP.source && (
            <span className="text-white/40 text-xs">· {pendingXP.source.replace('_', ' ')}</span>
          )}
        </div>
      ),
      { duration: 2000, position: 'top-center' }
    )

    setPendingXP(null)
  }, [pendingXP, setPendingXP])

  return null
}
