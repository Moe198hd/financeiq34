export default function LoadingScreen() {
  return (
    <div className="min-h-screen bg-bg flex flex-col items-center justify-center gap-6">
      <div className="relative">
        {/* Outer glow ring */}
        <div className="absolute inset-0 rounded-full bg-brand-purple/20 blur-xl animate-pulse" />
        {/* Logo */}
        <div className="relative w-20 h-20 rounded-3xl bg-bg-card border border-border-light flex items-center justify-center text-4xl animate-float">
          💹
        </div>
      </div>

      <div className="text-center">
        <div className="font-display font-bold text-2xl text-white mb-1">FinanceIQ</div>
        <div className="text-white/40 text-sm">Loading your progress…</div>
      </div>

      {/* Spinner */}
      <div className="w-8 h-8 border-2 border-white/10 border-t-brand-purple rounded-full animate-spin" />
    </div>
  )
}
