import { motion } from 'framer-motion'
import Button from '../ui/Button'

function ScoreEmoji(score, total) {
  const pct = score / total
  if (pct === 1) return '🏆'
  if (pct >= 0.8) return '🔥'
  if (pct >= 0.6) return '💪'
  return '📚'
}

function WrongAnswerCard({ item, index }) {
  const { question, selectedIndex } = item
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.07 }}
      className="border-l-4 border-brand-pink bg-brand-pink/5 rounded-2xl p-4 mb-3"
    >
      <div className="flex items-center justify-between mb-3">
        <span className="badge-pill bg-brand-pink/15 text-brand-pink">Q{index + 1} Wrong</span>
        <span className="text-xs text-white/30 bg-bg-card px-2 py-0.5 rounded-lg">
          {question.type === 'mc' ? 'MC' : question.type === 'tf' ? 'T/F' : 'Scenario'}
        </span>
      </div>

      <p className="text-white/90 text-sm font-medium leading-relaxed mb-3">{question.q}</p>

      <div className="space-y-2 mb-3">
        {question.options.map((opt, i) => {
          const isCorrect = i === question.answer
          const isWrong = i === selectedIndex && !isCorrect
          if (!isCorrect && !isWrong) return null
          return (
            <div
              key={i}
              className="flex items-start gap-2 rounded-xl p-3 text-sm"
              style={{
                background: isCorrect ? 'rgba(0,229,160,0.08)' : 'rgba(255,61,127,0.08)',
                border: `1px solid ${isCorrect ? 'rgba(0,229,160,0.25)' : 'rgba(255,61,127,0.25)'}`,
              }}
            >
              <span className="text-base flex-shrink-0">{isCorrect ? '✅' : '❌'}</span>
              <span style={{ color: isCorrect ? '#00E5A0' : '#FF3D7F' }}>
                <span className="font-semibold">{isCorrect ? 'Correct: ' : 'Your answer: '}</span>
                {opt}
              </span>
            </div>
          )
        })}
      </div>

      <div className="bg-white/[0.04] rounded-xl p-3">
        <p className="text-xs font-bold text-white/30 uppercase tracking-widest mb-1.5">💡 Explanation</p>
        <p className="text-white/60 text-sm leading-relaxed">{question.explanation}</p>
      </div>
    </motion.div>
  )
}

export default function ResultsScreen({ lesson, score, total, wrongAnswers, xpGained, onRetry, onHome }) {
  const pct = Math.round((score / total) * 100)

  return (
    <div className="max-w-[430px] mx-auto px-5 py-8 pb-28">
      {/* Score header */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="text-center mb-8"
      >
        <div className="text-6xl mb-3">{ScoreEmoji(score, total)}</div>

        <div
          className="font-display font-black text-6xl mb-2"
          style={{
            background: score === total
              ? 'linear-gradient(135deg, #FFD700, #FF6B35)'
              : 'linear-gradient(135deg, #00E5A0, #00C9FF)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
          }}
        >
          {score}/{total}
        </div>

        <p className="text-white/50 text-base">
          {score === total
            ? 'Perfect score! You\'re crushing it 🏆'
            : score >= total * 0.8
            ? 'Almost perfect — review the ones below'
            : 'Keep drilling — you\'ll get there!'}
        </p>

        <div className="inline-flex items-center gap-2 bg-brand-purple/15 border border-brand-purple/25 rounded-full px-4 py-2 mt-3">
          <span className="text-brand-gold text-sm">⚡</span>
          <span className="font-bold text-brand-purple text-sm">+{xpGained} XP earned</span>
        </div>

        {/* Score bar */}
        <div className="mt-5 h-2 bg-bg-card rounded-full overflow-hidden mx-6">
          <motion.div
            className="h-full rounded-full"
            style={{
              background: score === total
                ? 'linear-gradient(90deg, #FFD700, #FF6B35)'
                : 'linear-gradient(90deg, #00E5A0, #00C9FF)',
            }}
            initial={{ width: 0 }}
            animate={{ width: `${pct}%` }}
            transition={{ duration: 0.8, delay: 0.3, ease: 'easeOut' }}
          />
        </div>
        <p className="text-white/30 text-xs mt-2">{pct}% accuracy</p>
      </motion.div>

      {/* Wrong answers */}
      {wrongAnswers.length > 0 ? (
        <div className="mb-6">
          <div className="flex items-center gap-3 bg-brand-pink/8 border border-brand-pink/20 rounded-2xl p-4 mb-4">
            <span className="text-2xl">📋</span>
            <div>
              <p className="font-semibold text-brand-pink text-sm">
                {wrongAnswers.length} question{wrongAnswers.length > 1 ? 's' : ''} to review
              </p>
              <p className="text-white/40 text-xs mt-0.5">Study these before the next round</p>
            </div>
          </div>
          {wrongAnswers.map((item, i) => (
            <WrongAnswerCard key={i} item={item} index={i} />
          ))}
        </div>
      ) : (
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-brand-green/6 border border-brand-green/20 rounded-2xl p-5 text-center mb-6"
        >
          <div className="text-3xl mb-2">🎯</div>
          <p className="font-semibold text-brand-green text-base">No wrong answers!</p>
          <p className="text-white/40 text-sm mt-1">You've mastered this topic. Next lesson awaits!</p>
        </motion.div>
      )}

      {/* Actions */}
      <div className="space-y-3">
        <Button variant="primary" size="xl" fullWidth onClick={onRetry}>
          🔁 Retry Lesson
        </Button>
        <Button variant="secondary" size="xl" fullWidth onClick={onHome}>
          ← Back to Home
        </Button>
      </div>
    </div>
  )
}
