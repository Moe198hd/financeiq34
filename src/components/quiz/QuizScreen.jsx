import { useState, useEffect, useRef, useCallback } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { X, Lightbulb } from 'lucide-react'
import { LESSONS, DAILY_CHALLENGE } from '../../data/lessons'
import { useGame } from '../../context/GameContext'
import { useAuth } from '../../context/AuthContext'
import TimerRing from './TimerRing'
import ResultsScreen from './ResultsScreen'
import Button from '../ui/Button'
import toast from 'react-hot-toast'

const TIMER_SECONDS = 30
const HINT_COST = 15 // XP cost per hint

function HintModal({ hint, onClose, onUse, hasUsed }) {
  return (
    <div className="fixed inset-0 bg-black/70 backdrop-blur-sm z-40 flex items-end justify-center p-4">
      <motion.div
        initial={{ y: 60, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: 60, opacity: 0 }}
        className="w-full max-w-[430px] bg-bg-surface border border-border-light rounded-3xl p-6 space-y-4"
      >
        <div className="flex items-center gap-2">
          <Lightbulb className="w-5 h-5 text-brand-yellow" />
          <span className="font-semibold text-white">Hint</span>
          {!hasUsed && (
            <span className="ml-auto text-xs text-brand-pink font-semibold">-{HINT_COST} XP</span>
          )}
        </div>
        {hasUsed ? (
          <p className="text-white/70 text-sm leading-relaxed">{hint}</p>
        ) : (
          <p className="text-white/40 text-sm">Using a hint costs {HINT_COST} XP. Worth it?</p>
        )}
        <div className="flex gap-3">
          {!hasUsed && (
            <Button variant="primary" size="md" fullWidth onClick={onUse}>
              Use Hint (-{HINT_COST} XP)
            </Button>
          )}
          <Button
            variant={hasUsed ? 'primary' : 'secondary'}
            size="md"
            fullWidth={hasUsed}
            onClick={onClose}
          >
            {hasUsed ? 'Got it' : 'Cancel'}
          </Button>
        </div>
      </motion.div>
    </div>
  )
}

export default function QuizScreen() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { completeLesson, completeDailyChallenge, addXP, isPremium } = useGame()
  const { profile } = useAuth()

  // Resolve lesson or daily challenge
  const isDaily = id === 'daily'
  const lesson = isDaily
    ? { ...DAILY_CHALLENGE, id: 'daily', title: 'Daily Challenge', color: '#FFD700', questions: [DAILY_CHALLENGE.question] }
    : LESSONS.find(l => l.id === id)

  // State
  const [qIdx, setQIdx] = useState(0)
  const [selected, setSelected] = useState(null)
  const [confirmed, setConfirmed] = useState(false)
  const [timer, setTimer] = useState(TIMER_SECONDS)
  const [timerActive, setTimerActive] = useState(true)
  const [score, setScore] = useState(0)
  const [wrongAnswers, setWrongAnswers] = useState([])
  const [showHint, setShowHint] = useState(false)
  const [hintUsed, setHintUsed] = useState(false)
  const [usedHintThisLesson, setUsedHintThisLesson] = useState(false)
  const [fastAnswer, setFastAnswer] = useState(false)
  const [done, setDone] = useState(false)
  const [xpGained, setXpGained] = useState(0)
  const timerRef = useRef(null)
  const startRef = useRef(Date.now())

  const q = lesson?.questions[qIdx]

  // ── Timer ──────────────────────────────────────────────────────────────────

  useEffect(() => {
    if (!timerActive || confirmed) return
    if (timer <= 0) { handleTimeout(); return }
    timerRef.current = setTimeout(() => setTimer(t => t - 1), 1000)
    return () => clearTimeout(timerRef.current)
  }, [timer, timerActive, confirmed]) // eslint-disable-line

  const handleTimeout = useCallback(() => {
    setTimerActive(false)
    setConfirmed(true)
    if (q) setWrongAnswers(prev => [...prev, { question: q, selectedIndex: -1 }])
  }, [q])

  // Reset per question
  const resetQuestion = () => {
    setSelected(null)
    setConfirmed(false)
    setTimer(TIMER_SECONDS)
    setTimerActive(true)
    setHintUsed(false)
    setFastAnswer(false)
    startRef.current = Date.now()
  }

  // ── Interactions ─────────────────────────────────────────────────────────

  const handleSelect = (idx) => {
    if (confirmed) return
    setSelected(idx)
  }

  const handleConfirm = () => {
    if (selected === null) return
    clearTimeout(timerRef.current)
    setTimerActive(false)
    setConfirmed(true)

    const elapsed = (Date.now() - startRef.current) / 1000
    setFastAnswer(elapsed < 5)

    if (selected === q.answer) {
      setScore(s => s + 1)
      if (elapsed < 5) {
        // Unlock speed demon badge (handled in game context via completeLesson)
      }
    } else {
      setWrongAnswers(prev => [...prev, { question: q, selectedIndex: selected }])
    }
  }

  const handleNext = () => {
    const nextIdx = qIdx + 1
    if (nextIdx >= lesson.questions.length) {
      handleFinish()
    } else {
      setQIdx(nextIdx)
      resetQuestion()
    }
  }

  const handleFinish = async () => {
    const total = lesson.questions.length
    let gained = 0

    if (isDaily) {
      await completeDailyChallenge(score)
      gained = score === total ? DAILY_CHALLENGE.xpReward : Math.round((score / total) * DAILY_CHALLENGE.xpReward)
    } else {
      gained = await completeLesson(lesson.id, score, total, usedHintThisLesson) ?? 0
    }

    setXpGained(gained)
    setDone(true)
  }

  const handleUseHint = async () => {
    await addXP(-HINT_COST, 'hint')
    setHintUsed(true)
    setUsedHintThisLesson(true)
    toast(`💡 Hint unlocked!`, { icon: '💡' })
  }

  // ── Guard ─────────────────────────────────────────────────────────────────

  if (!lesson) {
    return (
      <div className="screen-padding text-center pt-20">
        <p className="text-white/40">Lesson not found.</p>
        <button onClick={() => navigate('/')} className="text-brand-purple mt-4 text-sm">← Go home</button>
      </div>
    )
  }

  if (done) {
    return (
      <ResultsScreen
        lesson={lesson}
        score={score}
        total={lesson.questions.length}
        wrongAnswers={wrongAnswers}
        xpGained={xpGained}
        onRetry={() => {
          setQIdx(0); setScore(0); setWrongAnswers([]); setDone(false); setXpGained(0)
          resetQuestion()
        }}
        onHome={() => navigate('/')}
      />
    )
  }

  const timerColor = timer > 15 ? '#00E5A0' : timer > 7 ? '#FFB800' : '#FF3D7F'
  const typeLabel = q.type === 'mc' ? 'Multiple Choice' : q.type === 'tf' ? 'True / False' : 'Scenario'

  return (
    <div className="max-w-[430px] mx-auto px-5 py-6 min-h-screen flex flex-col">
      {/* Top bar */}
      <div className="flex items-center justify-between mb-5">
        <button
          onClick={() => { clearTimeout(timerRef.current); navigate('/') }}
          className="text-white/30 hover:text-white/60 transition-colors p-1"
        >
          <X className="w-6 h-6" />
        </button>

        {/* Progress pills */}
        <div className="flex gap-1.5">
          {lesson.questions.map((_, i) => (
            <div
              key={i}
              className="h-1.5 rounded-full transition-all duration-300"
              style={{
                width: i === qIdx ? 24 : 10,
                background:
                  i < qIdx
                    ? '#00E5A0'
                    : i === qIdx
                    ? lesson.color
                    : '#222233',
              }}
            />
          ))}
        </div>

        <div className="text-xs font-semibold text-white/30">
          {qIdx + 1}/{lesson.questions.length}
        </div>
      </div>

      {/* Timer */}
      <div className="flex justify-center mb-5">
        <TimerRing seconds={timer} total={TIMER_SECONDS} />
      </div>

      {/* Question type tag */}
      <div className="mb-3">
        <span
          className="text-[11px] font-bold uppercase tracking-widest px-2.5 py-1 rounded-full"
          style={{ background: `${lesson.color}20`, color: lesson.color }}
        >
          {typeLabel}
        </span>
      </div>

      {/* Question */}
      <AnimatePresence mode="wait">
        <motion.div
          key={qIdx}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -12 }}
          className="text-white text-lg font-semibold leading-relaxed mb-6"
        >
          {q.q}
        </motion.div>
      </AnimatePresence>

      {/* Options */}
      <div className="space-y-3 flex-1">
        {q.options.map((opt, i) => {
          let bg = '#111118'
          let border = '#222233'
          let color = '#DDDDEE'
          let icon = String.fromCharCode(65 + i)

          if (confirmed) {
            if (i === q.answer) {
              bg = 'rgba(0,229,160,0.1)'; border = '#00E5A0'; color = '#00E5A0'; icon = '✓'
            } else if (i === selected) {
              bg = 'rgba(255,61,127,0.08)'; border = '#FF3D7F'; color = '#FF3D7F'; icon = '✗'
            }
          } else if (selected === i) {
            bg = `${lesson.color}12`; border = lesson.color; color = lesson.color
          }

          return (
            <motion.button
              key={i}
              onClick={() => handleSelect(i)}
              whileTap={!confirmed ? { scale: 0.98 } : {}}
              animate={confirmed && i === selected && selected !== q.answer ? { x: [0, -5, 5, -5, 5, 0] } : {}}
              transition={{ duration: 0.35 }}
              className="w-full flex items-center gap-3 rounded-2xl p-4 text-left transition-all duration-150"
              style={{ background: bg, border: `2px solid ${border}`, color, cursor: confirmed ? 'default' : 'pointer' }}
            >
              <span
                className="w-7 h-7 rounded-lg flex items-center justify-center text-xs font-bold flex-shrink-0 border"
                style={{ background: `${border}25`, borderColor: border, color }}
              >
                {icon}
              </span>
              <span className="text-sm font-medium leading-snug">{opt}</span>
            </motion.button>
          )
        })}
      </div>

      {/* Explanation */}
      <AnimatePresence>
        {confirmed && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-4 rounded-2xl p-4"
            style={{
              background: selected === q.answer ? 'rgba(0,229,160,0.06)' : 'rgba(255,61,127,0.06)',
              border: `1px solid ${selected === q.answer ? 'rgba(0,229,160,0.25)' : 'rgba(255,61,127,0.25)'}`,
            }}
          >
            <p className="text-xs font-bold mb-1.5" style={{ color: selected === q.answer ? '#00E5A0' : '#FF3D7F' }}>
              {timer === 0 ? '⏱️ Time\'s up!' : selected === q.answer ? `✅ Correct!${fastAnswer ? ' ⚡ Fast!' : ''}` : '❌ Not quite'}
            </p>
            <p className="text-white/60 text-sm leading-relaxed">{q.explanation}</p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Hint (pre-confirm only) */}
      {!confirmed && q.hint && (
        <button
          onClick={() => setShowHint(true)}
          className="mt-3 flex items-center gap-1.5 text-xs text-white/30 hover:text-brand-yellow transition-colors mx-auto"
        >
          <Lightbulb className="w-3.5 h-3.5" />
          Need a hint? {!hintUsed && `(-${HINT_COST} XP)`}
        </button>
      )}

      {/* Bottom CTA */}
      <div className="mt-4">
        {!confirmed ? (
          <Button
            variant="primary"
            size="xl"
            fullWidth
            disabled={selected === null}
            onClick={handleConfirm}
            style={selected !== null ? {} : { background: '#1A1A2E' }}
          >
            Check Answer
          </Button>
        ) : (
          <Button variant="success" size="xl" fullWidth onClick={handleNext}>
            {qIdx + 1 === lesson.questions.length ? 'See Results →' : 'Next Question →'}
          </Button>
        )}
      </div>

      {/* Hint modal */}
      <AnimatePresence>
        {showHint && (
          <HintModal
            hint={q.hint}
            hasUsed={hintUsed}
            onClose={() => setShowHint(false)}
            onUse={async () => { await handleUseHint(); }}
          />
        )}
      </AnimatePresence>
    </div>
  )
}
