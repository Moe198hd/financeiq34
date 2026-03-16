import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom'
import { AuthProvider, useAuth } from './context/AuthContext'
import { GameProvider } from './context/GameContext'
import LoadingScreen from './components/ui/LoadingScreen'
import AuthPage from './components/auth/AuthPage'
import OnboardingFlow from './components/onboarding/OnboardingFlow'
import AppLayout from './components/layout/AppLayout'
import HomeScreen from './components/home/HomeScreen'
import QuizScreen from './components/quiz/QuizScreen'
import LeaderboardScreen from './components/leaderboard/LeaderboardScreen'
import ProfileScreen from './components/profile/ProfileScreen'
import PremiumPage from './components/premium/PremiumPage'
import UpdatePasswordPage from './components/auth/UpdatePasswordPage'

// ── Route guards ──────────────────────────────────────────────────────────────

function RequireAuth({ children }) {
  const { user, loading } = useAuth()
  const location = useLocation()

  if (loading) return <LoadingScreen />
  if (!user) return <Navigate to="/auth" state={{ from: location }} replace />
  return children
}

function RequireOnboarding({ children }) {
  const { profile, loading } = useAuth()
  const location = useLocation()

  if (loading) return <LoadingScreen />

  // New user: profile exists but onboarding not complete
  if (profile && !profile.onboarding_complete) {
    return <Navigate to="/onboarding" replace />
  }

  return children
}

function AuthGuard({ children }) {
  const { user, loading, passwordRecovery } = useAuth()

  if (loading) return <LoadingScreen />

  // Redirect authenticated + onboarded users away from auth page
  if (user && !passwordRecovery) {
    return <Navigate to="/" replace />
  }

  return children
}

// ── App routes ────────────────────────────────────────────────────────────────

function AppRoutes() {
  const { passwordRecovery } = useAuth()

  return (
    <Routes>
      {/* Public routes */}
      <Route
        path="/auth"
        element={
          <AuthGuard>
            <AuthPage />
          </AuthGuard>
        }
      />
      <Route path="/update-password" element={<UpdatePasswordPage />} />

      {/* Onboarding (authenticated, not yet onboarded) */}
      <Route
        path="/onboarding"
        element={
          <RequireAuth>
            <OnboardingFlow />
          </RequireAuth>
        }
      />

      {/* Main app (authenticated + onboarded) */}
      <Route
        element={
          <RequireAuth>
            <RequireOnboarding>
              <AppLayout />
            </RequireOnboarding>
          </RequireAuth>
        }
      >
        <Route index element={<HomeScreen />} />
        <Route path="quiz/:id" element={<QuizScreen />} />
        <Route path="leaderboard" element={<LeaderboardScreen />} />
        <Route path="profile" element={<ProfileScreen />} />
        <Route path="premium" element={<PremiumPage />} />
      </Route>

      {/* Catch-all */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <GameProvider>
          <AppRoutes />
        </GameProvider>
      </AuthProvider>
    </BrowserRouter>
  )
}
