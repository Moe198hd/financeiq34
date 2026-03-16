import clsx from 'clsx'

export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  loading = false,
  fullWidth = false,
  className,
  ...props
}) {
  const base =
    'font-semibold rounded-2xl transition-all duration-200 active:scale-[0.97] ' +
    'disabled:opacity-40 disabled:cursor-not-allowed flex items-center justify-center gap-2 ' +
    'focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-purple/60'

  const variants = {
    primary:
      'bg-gradient-to-r from-brand-purple to-brand-cyan text-white ' +
      'hover:brightness-110 shadow-lg shadow-brand-purple/20',
    secondary:
      'bg-white/[0.06] text-white/80 border border-white/10 hover:bg-white/10',
    danger:
      'bg-brand-pink text-white hover:brightness-110',
    ghost:
      'text-white/50 hover:text-white hover:bg-white/[0.06]',
    success:
      'bg-gradient-to-r from-brand-green to-brand-cyan text-black font-bold ' +
      'hover:brightness-110',
  }

  const sizes = {
    sm: 'px-4 py-2.5 text-sm',
    md: 'px-5 py-3.5 text-base',
    lg: 'px-6 py-4 text-base',
    xl: 'px-6 py-[18px] text-lg',
  }

  return (
    <button
      className={clsx(
        base,
        variants[variant],
        sizes[size],
        fullWidth && 'w-full',
        className
      )}
      disabled={props.disabled || loading}
      {...props}
    >
      {loading ? (
        <>
          <Spinner />
          <span className="opacity-60">Loading…</span>
        </>
      ) : (
        children
      )}
    </button>
  )
}

function Spinner() {
  return (
    <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
  )
}
