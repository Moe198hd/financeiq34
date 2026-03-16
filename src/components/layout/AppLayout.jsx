import { Outlet } from 'react-router-dom'
import { Toaster } from 'react-hot-toast'
import BottomNav from './BottomNav'
import BadgeUnlockCelebration from '../gamification/BadgeUnlockCelebration'
import LevelUpModal from '../gamification/LevelUpModal'
import XPGainToast from '../gamification/XPGainToast'

export default function AppLayout() {
  return (
    <div className="min-h-screen bg-bg">
      {/* Phone-frame centering — full bleed on mobile, framed on desktop */}
      <div className="max-w-[430px] mx-auto relative min-h-screen">
        {/* Desktop side shadow */}
        <div className="hidden md:block absolute inset-y-0 -left-px w-px bg-border/50" />
        <div className="hidden md:block absolute inset-y-0 -right-px w-px bg-border/50" />

        {/* Page content */}
        <main className="pb-24">
          <Outlet />
        </main>

        {/* Bottom navigation */}
        <BottomNav />

        {/* Global overlay components */}
        <BadgeUnlockCelebration />
        <LevelUpModal />
        <XPGainToast />
      </div>

      {/* Toast notifications */}
      <Toaster
        position="top-center"
        containerStyle={{ top: 60 }}
        toastOptions={{
          duration: 3000,
          style: {
            background: '#1A1A2E',
            color: '#F0F0FF',
            border: '1px solid #2A2A4A',
            borderRadius: '14px',
            fontSize: '14px',
            fontFamily: '"DM Sans", system-ui',
          },
          success: {
            iconTheme: { primary: '#00E5A0', secondary: '#1A1A2E' },
          },
          error: {
            iconTheme: { primary: '#FF3D7F', secondary: '#1A1A2E' },
          },
        }}
      />
    </div>
  )
}
