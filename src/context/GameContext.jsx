import { createContext, useContext, useEffect, useState, useCallback } from 'react'
import { supabase } from '../lib/supabase'
import { useAuth } from './AuthContext'
import { BADGES } from '../data/badges'
import { getLevelInfo } from '../data/levels'

const GameContext = createContext({})

export function GameProvider({ children }) {
  const { user, profile, updateProfile } = useAuth()

  const [lessonProgress, setLessonProgress] = useState({})  // { lessonId: progress_row }
  const [earnedBadges, setEarnedBadges] = useState([])       // badge id strings

  // Pending celebrations (cleared by the UI after showing them)
  const [pendingBadge, setPendingBadge] = useState(null)
  const [pendingLevelUp, setPendingLevelUp] = useState(null)
  const [pendingXP, setPendingXP] = useState(null)

  const [gameLoading, setGameLoading] = useState(true)

  // ── Load game data when user authenticates ──────────────────────────────

  useEffect(() => {
    if (user) {
      fetchGameData()
    } else {
      setLessonProgress({})
      setEarnedBadges([])
      setGameLoading(false)
    }
  }, [user]) // eslint-disable-line react-hooks/exhaustive-deps

  const fetchGameData = async () => {
    setGameLoading(true)
    const [progressRes, badgesRes] = await Promise.all([
      supabase.from('lesson_progress').select('*').eq('user_id', user.id),
      supabase.from('badge_unlocks').select('badge_id').eq('user_id', user.id),
    ])

    if (progressRes.data) {
      const map = {}
      progressRes.data.forEach(p => { map[p.lesson_id] = p })
      setLessonProgress(map)
    }

    if (badgesRes.data) {
      setEarnedBadges(badgesRes.data.map(b => b.badge_id))
    }

    setGameLoading(false)
  }

  // ── XP & Leveling ────────────────────────────────────────────────────────

  const addXP = useCallback(async (amount, source = '') => {
    if (!profile) return 0

    const currentXp = profile.xp ?? 0
    const newXp = currentXp + amount
    const oldLevel = profile.level ?? 1
    const newLevelInfo = getLevelInfo(newXp)
    const newLevel = newLevelInfo.level

    await updateProfile({ xp: newXp, level: newLevel })

    // Queue XP toast
    setPendingXP({ amount, source })

    // Queue level-up celebration if applicable
    if (newLevel > oldLevel) {
      setPendingLevelUp(newLevelInfo)
    }

    return { newXp, newLevel, leveledUp: newLevel > oldLevel }
  }, [profile, updateProfile])

  // ── Lesson Completion ────────────────────────────────────────────────────

  const completeLesson = useCallback(async (lessonId, score, total, usedHint = false) => {
    if (!user || !profile) return

    const existing = lessonProgress[lessonId]
    const bestScore = Math.max(score, existing?.best_score ?? 0)
    const attempts = (existing?.attempts ?? 0) + 1

    const { data } = await supabase
      .from('lesson_progress')
      .upsert(
        {
          user_id: user.id,
          lesson_id: lessonId,
          completed: true,
          score,
          best_score: bestScore,
          attempts,
          completed_at: new Date().toISOString(),
        },
        { onConflict: 'user_id,lesson_id' }
      )
      .select()
      .single()

    if (data) {
      setLessonProgress(prev => ({ ...prev, [lessonId]: data }))
    }

    // Update streak
    await updateStreak()

    // Check & unlock badges
    const completedCount = Object.values(lessonProgress).filter(p => p.completed).length
    await _checkAndUnlockBadges({ lessonId, score, total, completedCount, usedHint })

    // Award XP
    const baseXP = Math.round((score / total) * 100)
    const bonusXP = score === total ? 50 : 0
    const xpGained = baseXP + bonusXP
    await addXP(xpGained, lessonId)

    return xpGained
  }, [user, profile, lessonProgress, addXP]) // eslint-disable-line react-hooks/exhaustive-deps

  // ── Badges ────────────────────────────────────────────────────────────────

  const unlockBadge = useCallback(async (badgeId) => {
    if (earnedBadges.includes(badgeId)) return

    const { error } = await supabase.from('badge_unlocks').insert({
      user_id: user.id,
      badge_id: badgeId,
    })

    if (!error) {
      setEarnedBadges(prev => [...prev, badgeId])
      const badge = BADGES.find(b => b.id === badgeId)
      if (badge) {
        setPendingBadge(badge)
        // Badge also gives XP (silent, no toast)
        if (badge.xpReward) {
          const newXp = (profile?.xp ?? 0) + badge.xpReward
          const newLevel = getLevelInfo(newXp).level
          await updateProfile({ xp: newXp, level: newLevel })
        }
      }
    }
  }, [earnedBadges, user, profile, updateProfile])

  const _checkAndUnlockBadges = async ({ lessonId, score, total, completedCount, usedHint }) => {
    const xp = profile?.xp ?? 0
    const streak = profile?.streak ?? 0

    if (completedCount === 0) await unlockBadge('first_lesson')
    if (score === total) await unlockBadge('perfect_score')
    if (streak >= 3) await unlockBadge('streak_3')
    if (streak >= 7) await unlockBadge('streak_7')
    if (streak >= 30) await unlockBadge('streak_30')
    if (xp >= 500) await unlockBadge('points_500')
    if (xp >= 2000) await unlockBadge('points_2000')
    if (!usedHint) await unlockBadge('no_hints')

    // All topics complete
    const allCompleted = Object.keys(lessonProgress).length + 1 >= 5
    if (allCompleted) await unlockBadge('all_topics')
  }

  // ── Streak ────────────────────────────────────────────────────────────────

  const updateStreak = useCallback(async () => {
    if (!profile) return

    const todayStr = new Date().toDateString()
    const lastActiveStr = profile.last_active
      ? new Date(profile.last_active).toDateString()
      : null

    if (lastActiveStr === todayStr) return // Already updated today

    const yesterdayStr = new Date(Date.now() - 86_400_000).toDateString()
    let newStreak = lastActiveStr === yesterdayStr ? (profile.streak ?? 0) + 1 : 1
    const longestStreak = Math.max(newStreak, profile.longest_streak ?? 0)

    await updateProfile({
      streak: newStreak,
      longest_streak: longestStreak,
      last_active: new Date().toISOString(),
    })
  }, [profile, updateProfile])

  // ── Daily Challenge ───────────────────────────────────────────────────────

  const completeDailyChallenge = useCallback(async (score) => {
    if (!user) return

    const today = new Date().toISOString().split('T')[0]
    const { error } = await supabase.from('daily_challenge_completions').upsert(
      { user_id: user.id, challenge_date: today, score },
      { onConflict: 'user_id,challenge_date' }
    )

    if (!error) {
      await addXP(75, 'daily_challenge')
    }
  }, [user, addXP])

  const hasDoneChallenge = useCallback(async () => {
    if (!user) return false
    const today = new Date().toISOString().split('T')[0]
    const { data } = await supabase
      .from('daily_challenge_completions')
      .select('id')
      .eq('user_id', user.id)
      .eq('challenge_date', today)
      .single()
    return !!data
  }, [user])

  return (
    <GameContext.Provider
      value={{
        lessonProgress,
        earnedBadges,
        gameLoading,
        pendingBadge,
        pendingLevelUp,
        pendingXP,
        setPendingBadge,
        setPendingLevelUp,
        setPendingXP,
        addXP,
        completeLesson,
        unlockBadge,
        updateStreak,
        completeDailyChallenge,
        hasDoneChallenge,
        fetchGameData,
        // Convenience accessors from profile
        xp: profile?.xp ?? 0,
        level: profile?.level ?? 1,
        streak: profile?.streak ?? 0,
        longestStreak: profile?.longest_streak ?? 0,
        levelInfo: getLevelInfo(profile?.xp ?? 0),
        isPremium: profile?.is_premium ?? false,
      }}
    >
      {children}
    </GameContext.Provider>
  )
}

export const useGame = () => {
  const context = useContext(GameContext)
  if (!context) throw new Error('useGame must be used within GameProvider')
  return context
}
