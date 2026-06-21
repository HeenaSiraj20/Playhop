'use client'
import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { createClient } from '@/lib/supabase'
 
const bottomNav = { position: 'fixed', bottom: 0, left: 0, right: 0, background: 'white', borderTop: '1px solid #e2e8f0', display: 'flex', justifyContent: 'space-around', padding: '0.6rem 0 0.8rem', boxShadow: '0 -4px 20px rgba(0,0,0,0.08)', zIndex: 100 }
 
export default function ProfilePage() {
  const router = useRouter()
  const supabase = createClient()
  const [user, setUser] = useState(null)
  const [stats, setStats] = useState({ bookings: 0, reviews: 0, saved: 0 })
 
  useEffect(() => {
    const load = async () => {
      const { data: { user } } = await supabase.auth.getUser()
      if (!user) return router.push('/login')
      setUser(user)
      const { count } = await supabase.from('bookings').select('*', { count: 'exact', head: true }).eq('user_id', user.id)
      setStats(s => ({ ...s, bookings: count || 0 }))
    }
    load()
  }, [])
 
  const handleLogout = async () => {
    await supabase.auth.signOut()
    router.push('/login')
  }
 
  const userName = user?.user_metadata?.full_name || user?.email?.split('@')[0] || 'PlayHop User'
  const userEmail = user?.email || ''
 
  const menuSections = [
    {
      title: 'My Activity',
      items: [
        { icon: '🎫', label: 'My Bookings', sub: `${stats.bookings} booking${stats.bookings !== 1 ? 's' : ''}`, color: '#2563eb', action: () => router.push('/bookings') },
        { icon: '❤️', label: 'Saved Zones', sub: 'Your wishlist', color: '#db2777', action: null },
        { icon: '⭐', label: 'My Reviews', sub: 'Rate your experiences', color: '#f59e0b', action: null },
      ]
    },
    {
      title: 'Offers & Rewards',
      items: [
        { icon: '🎟️', label: 'Coupons & Offers', sub: 'Check latest deals', color: '#7c3aed', action: null },
        { icon: '🎁', label: 'Refer & Earn', sub: 'Get ₹100 per referral', color: '#059669', action: null },
        { icon: '💎', label: 'PlayHop Plus', sub: 'Coming soon!', color: '#db2777', action: null },
      ]
    },
    {
      title: 'Settings',
      items: [
        { icon: '🔔', label: 'Notifications', sub: 'Booking alerts & offers', color: '#0891b2', action: null },
        { icon: '⚙️', label: 'App Settings', sub: 'Preferences & privacy', color: '#64748b', action: null },
        { icon: '❓', label: 'Help & Support', sub: "We're here to help", color: '#2563eb', action: null },
      ]
    }
  ]
 
  return (
    <div style={{ minHeight: '100vh', background: '#f8f7ff', fontFamily: "'Plus Jakarta Sans', sans-serif", paddingBottom: '80px' }}>
      <link href="https://fonts.googleapis.com/css2?family=Nunito:wght@700;800;900&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap" rel="stylesheet" />
 
      {/* Header */}
      <div style={{ background: 'linear-gradient(135deg, #2563eb, #db2777)', padding: '1.5rem 1.25rem 4rem', borderRadius: '0 0 36px 36px', position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', right: '-20px', top: '-20px', fontSize: '8rem', opacity: 0.07 }}>👤</div>
        <h1 style={{ fontFamily: 'Nunito, sans-serif', fontWeight: 900, fontSize: '1.3rem', color: 'white', margin: '0 0 1.25rem' }}>My Profile</h1>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <div style={{ width: '64px', height: '64px', borderRadius: '20px', background: 'rgba(255,255,255,0.25)', border: '3px solid rgba(255,255,255,0.4)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'Nunito, sans-serif', fontWeight: 900, fontSize: '1.8rem', color: 'white', flexShrink: 0 }}>
            {userName[0]?.toUpperCase()}
          </div>
          <div>
            <p style={{ fontFamily: 'Nunito, sans-serif', fontWeight: 900, fontSize: '1.2rem', color: 'white', margin: '0 0 3px' }}>{userName}</p>
            <p style={{ color: 'rgba(255,255,255,0.75)', fontSize: '0.82rem', margin: '0 0 6px' }}>{userEmail}</p>
            <div style={{ display: 'flex', gap: '6px' }}>
              <span style={{ background: 'rgba(255,255,255,0.2)', color: 'white', padding: '2px 10px', borderRadius: '50px', fontSize: '0.7rem', fontWeight: 600, border: '1px solid rgba(255,255,255,0.3)' }}>📍 Bengaluru</span>
              <span style={{ background: 'rgba(255,255,255,0.2)', color: 'white', padding: '2px 10px', borderRadius: '50px', fontSize: '0.7rem', fontWeight: 600, border: '1px solid rgba(255,255,255,0.3)' }}>🎯 Explorer</span>
            </div>
          </div>
        </div>
      </div>
 
      {/* Stats card — overlapping header */}
      <div style={{ margin: '-2rem 1.25rem 0', position: 'relative', zIndex: 10 }}>
        <div style={{ background: 'white', borderRadius: '22px', padding: '1.1rem', boxShadow: '0 8px 28px rgba(37,99,235,0.15)', display: 'grid', gridTemplateColumns: '1fr 1fr 1fr' }}>
          {[[stats.bookings, 'Bookings', '🎫', '#2563eb'], [stats.reviews, 'Reviews', '⭐', '#f59e0b'], [stats.saved, 'Saved', '❤️', '#db2777']].map(([val, label, icon, color]) => (
            <div key={label} style={{ textAlign: 'center', padding: '0.25rem 0' }}>
              <div style={{ fontSize: '1.2rem', marginBottom: '2px' }}>{icon}</div>
              <p style={{ fontFamily: 'Nunito, sans-serif', fontWeight: 900, fontSize: '1.4rem', color: color, margin: '0 0 1px' }}>{val}</p>
              <p style={{ color: '#94a3b8', fontSize: '0.72rem', margin: 0 }}>{label}</p>
            </div>
          ))}
        </div>
      </div>
 
      {/* Menu sections */}
      <div style={{ padding: '1.5rem 1.25rem 0' }}>
        {menuSections.map(section => (
          <div key={section.title} style={{ marginBottom: '1.25rem' }}>
            <p style={{ fontFamily: 'Nunito, sans-serif', fontWeight: 800, color: '#94a3b8', fontSize: '0.72rem', textTransform: 'uppercase', letterSpacing: '1.5px', margin: '0 0 0.6rem 0.25rem' }}>{section.title}</p>
            <div style={{ background: 'white', borderRadius: '18px', overflow: 'hidden', boxShadow: '0 2px 12px rgba(0,0,0,0.05)' }}>
              {section.items.map((item, idx) => (
                <div key={item.label}>
                  <button onClick={item.action || undefined}
                    style={{ width: '100%', display: 'flex', alignItems: 'center', gap: '0.85rem', padding: '0.9rem 1rem', background: 'none', border: 'none', cursor: item.action ? 'pointer' : 'default', textAlign: 'left' }}>
                    <div style={{ width: '40px', height: '40px', borderRadius: '12px', background: `${item.color}15`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.2rem', flexShrink: 0 }}>{item.icon}</div>
                    <div style={{ flex: 1 }}>
                      <p style={{ fontFamily: 'Nunito, sans-serif', fontWeight: 800, color: '#1e293b', margin: '0 0 1px', fontSize: '0.9rem' }}>{item.label}</p>
                      <p style={{ color: '#94a3b8', fontSize: '0.72rem', margin: 0 }}>{item.sub}</p>
                    </div>
                    <span style={{ color: '#cbd5e1', fontSize: '1.1rem' }}>›</span>
                  </button>
                  {idx < section.items.length - 1 && <div style={{ height: '1px', background: '#f1f5f9', margin: '0 1rem' }} />}
                </div>
              ))}
            </div>
          </div>
        ))}
 
        {/* Logout */}
        <button onClick={handleLogout}
          style={{ width: '100%', padding: '0.9rem', borderRadius: '16px', border: '1.5px solid #fecaca', background: 'white', color: '#ef4444', fontFamily: 'Nunito, sans-serif', fontWeight: 800, fontSize: '0.95rem', cursor: 'pointer', marginBottom: '1rem' }}>
          🚪 Sign Out
        </button>
 
        <p style={{ textAlign: 'center', color: '#cbd5e1', fontSize: '0.72rem', fontFamily: 'Plus Jakarta Sans, sans-serif' }}>
          PlayHop v1.0 · Made with ❤️ in Bangalore
        </p>
      </div>
 
      {/* Bottom Nav */}
      <div style={bottomNav}>
        {[['🏠', 'Home', '/home'], ['🎫', 'Bookings', '/bookings'], ['👤', 'Profile', '/profile']].map(([icon, label, path]) => {
          const isActive = path === '/profile'
          return (
            <button key={path} onClick={() => router.push(path)}
              style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '2px', background: 'none', border: 'none', cursor: 'pointer', color: isActive ? '#2563eb' : '#94a3b8', fontFamily: 'Plus Jakarta Sans, sans-serif', fontSize: '0.7rem', fontWeight: 600, padding: '0 1rem' }}>
              <span style={{ fontSize: '1.35rem' }}>{icon}</span>
              {label}
              {isActive && <div style={{ width: '4px', height: '4px', borderRadius: '2px', background: '#2563eb' }} />}
            </button>
          )
        })}
      </div>
    </div>
  )
}