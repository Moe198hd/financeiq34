-- ============================================================
-- FinanceIQ — Initial Database Schema
-- Run this in your Supabase SQL Editor
-- ============================================================

-- ── Profiles ──────────────────────────────────────────────────────────────────
-- One row per user, created automatically via trigger on auth.users insert

CREATE TABLE IF NOT EXISTS profiles (
  id                 UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  display_name       TEXT NOT NULL DEFAULT 'Finance Student',
  avatar_emoji       TEXT DEFAULT '🧑‍💼',
  goals              TEXT[] DEFAULT '{}',
  xp                 INTEGER NOT NULL DEFAULT 0,
  level              INTEGER NOT NULL DEFAULT 1,
  streak             INTEGER NOT NULL DEFAULT 0,
  longest_streak     INTEGER NOT NULL DEFAULT 0,
  last_active        TIMESTAMPTZ,
  is_premium         BOOLEAN NOT NULL DEFAULT FALSE,
  onboarding_complete BOOLEAN NOT NULL DEFAULT FALSE,
  created_at         TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at         TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ── Lesson Progress ───────────────────────────────────────────────────────────

CREATE TABLE IF NOT EXISTS lesson_progress (
  id            UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id       UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  lesson_id     TEXT NOT NULL,
  completed     BOOLEAN NOT NULL DEFAULT FALSE,
  score         INTEGER NOT NULL DEFAULT 0,
  best_score    INTEGER NOT NULL DEFAULT 0,
  attempts      INTEGER NOT NULL DEFAULT 0,
  completed_at  TIMESTAMPTZ,
  UNIQUE(user_id, lesson_id)
);

-- ── Badge Unlocks ─────────────────────────────────────────────────────────────

CREATE TABLE IF NOT EXISTS badge_unlocks (
  id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id     UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  badge_id    TEXT NOT NULL,
  unlocked_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE(user_id, badge_id)
);

-- ── Daily Challenge Completions ───────────────────────────────────────────────

CREATE TABLE IF NOT EXISTS daily_challenge_completions (
  id             UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id        UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  challenge_date DATE NOT NULL DEFAULT CURRENT_DATE,
  score          INTEGER NOT NULL DEFAULT 0,
  completed_at   TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE(user_id, challenge_date)
);

-- ── Enable Row Level Security ─────────────────────────────────────────────────

ALTER TABLE profiles                  ENABLE ROW LEVEL SECURITY;
ALTER TABLE lesson_progress           ENABLE ROW LEVEL SECURITY;
ALTER TABLE badge_unlocks             ENABLE ROW LEVEL SECURITY;
ALTER TABLE daily_challenge_completions ENABLE ROW LEVEL SECURITY;

-- ── RLS Policies ──────────────────────────────────────────────────────────────

-- Profiles: public read (for leaderboard), own write
CREATE POLICY "profiles_select_public"
  ON profiles FOR SELECT USING (true);

CREATE POLICY "profiles_insert_own"
  ON profiles FOR INSERT WITH CHECK (auth.uid() = id);

CREATE POLICY "profiles_update_own"
  ON profiles FOR UPDATE USING (auth.uid() = id);

-- Lesson progress: own only
CREATE POLICY "lesson_progress_all_own"
  ON lesson_progress FOR ALL USING (auth.uid() = user_id);

-- Badges: own only
CREATE POLICY "badge_unlocks_all_own"
  ON badge_unlocks FOR ALL USING (auth.uid() = user_id);

-- Daily challenge: own only
CREATE POLICY "daily_challenge_all_own"
  ON daily_challenge_completions FOR ALL USING (auth.uid() = user_id);

-- ── Trigger: Auto-create profile on signup ────────────────────────────────────

CREATE OR REPLACE FUNCTION handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO public.profiles (id, display_name)
  VALUES (
    NEW.id,
    COALESCE(NEW.raw_user_meta_data->>'display_name', 'Finance Student')
  )
  ON CONFLICT (id) DO NOTHING;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION handle_new_user();

-- ── Leaderboard view ──────────────────────────────────────────────────────────

CREATE OR REPLACE VIEW leaderboard AS
  SELECT
    id,
    display_name,
    avatar_emoji,
    xp,
    level,
    streak,
    ROW_NUMBER() OVER (ORDER BY xp DESC) AS rank
  FROM profiles
  ORDER BY xp DESC
  LIMIT 100;

-- ── Updated_at trigger ────────────────────────────────────────────────────────

CREATE OR REPLACE FUNCTION update_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER profiles_updated_at
  BEFORE UPDATE ON profiles
  FOR EACH ROW EXECUTE FUNCTION update_updated_at();
