'use client'
import { useRouter } from 'next/navigation'

const NAV_ITEMS = [
  { icon: '🏠', label: 'Home', path: '/home' },
  { icon: '🎫', label: 'Bookings', path: '/bookings' },
  { icon: '👤', label: 'Profile', path: '/profile' },
]

export default function BottomNav({ active }) {
  const router = useRouter()
  return (
    <nav className="bottom-nav">
      {NAV_ITEMS.map(({ icon, label, path }) => {
        const isActive = active === label.toLowerCase()
        return (
          <button key={path} onClick={() => router.push(path)}
            className="flex flex-col items-center gap-1 transition-all px-4"
            style={{ color: isActive ? '#f97316' : '#9ca3af' }}>
            <div className={`text-2xl transition-transform ${isActive ? 'scale-110' : ''}`}>{icon}</div>
            <span className={`text-xs font-jakarta font-semibold`}>{label}</span>
            {isActive && <div className="w-1 h-1 rounded-full bg-orange-500" />}
          </button>
        )
      })}
    </nav>
  )
}
