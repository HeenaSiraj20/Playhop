'use client'
import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { createClient } from '@/lib/supabase'
 
const CATEGORY_EMOJI = {
  'Snow & Ice': '❄️', 'Amusement Park': '🎢', 'Gaming Zone': '🎮',
  'Theme Park': '🎬', 'Adventure Sports': '🧗', 'Sports Zone': '⚽', 'Water Park': '🌊'
}
const CATEGORY_COLOR = {
  'Snow & Ice': '#00c9ff', 'Amusement Park': '#ff6b35', 'Gaming Zone': '#7c3aed',
  'Theme Park': '#ec4899', 'Adventure Sports': '#f59e0b', 'Sports Zone': '#06b6d4', 'Water Park': '#3b82f6'
}
 
const bottomNav = { position: 'fixed', bottom: 0, left: 0, right: 0, background: 'white', borderTop: '1px solid #e2e8f0', display: 'flex', justifyContent: 'space-around', padding: '0.6rem 0 0.8rem', boxShadow: '0 -4px 20px rgba(0,0,0,0.08)', zIndex: 100 }
 
export default function BookingsPage() {
  const router = useRouter()
  const supabase = createClient()
  const [bookings, setBookings] = useState([])
  const [loading, setLoading] = useState(true)
  const [filter, setFilter] = useState('all')
 
  useEffect(() => {
    const load = async () => {
      const { data: { user } } = await supabase.auth.getUser()
      if (!user) return router.push('/login')
      const { data } = await supabase.from('bookings').select('*').eq('user_id', user.id).order('created_at', { ascending: false })
      setBookings(data || [])
      setLoading(false)
    }
    load()
  }, [])
 
  const filtered = filter === 'all' ? bookings : bookings.filter(b => b.status === filter)
 
  return (
    <div style={{ minHeight: '100vh', background: '#f8f7ff', fontFamily: "'Plus Jakarta Sans', sans-serif", paddingBottom: '80px' }}>
      <link href="https://fonts.googleapis.com/css2?family=Nunito:wght@700;800;900&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap" rel="stylesheet" />
 
      {/* Header */}
      <div style={{ background: 'linear-gradient(135deg, #2563eb, #db2777)', padding: '1.5rem 1.25rem 1.75rem', borderRadius: '0 0 28px 28px', marginBottom: '1.25rem' }}>
        <h1 style={{ fontFamily: 'Nunito, sans-serif', fontWeight: 900, fontSize: '1.6rem', color: 'white', margin: '0 0 0.25rem' }}>My Bookings 🎫</h1>
        <p style={{ color: 'rgba(255,255,255,0.75)', fontSize: '0.82rem', margin: 0 }}>{bookings.length} total adventure{bookings.length !== 1 ? 's' : ''}</p>
      </div>
 
      {/* Filter tabs */}
      <div style={{ display: 'flex', gap: '0.5rem', padding: '0 1.25rem', marginBottom: '1rem', overflowX: 'auto' }}>
        {[['all', 'All'], ['confirmed', 'Confirmed'], ['completed', 'Completed'], ['cancelled', 'Cancelled']].map(([val, label]) => (
          <button key={val} onClick={() => setFilter(val)}
            style={{ whiteSpace: 'nowrap', padding: '0.45rem 1rem', borderRadius: '50px', border: `2px solid ${filter === val ? '#2563eb' : '#e2e8f0'}`, background: filter === val ? '#2563eb' : 'white', color: filter === val ? 'white' : '#64748b', fontFamily: 'Plus Jakarta Sans, sans-serif', fontWeight: 600, fontSize: '0.8rem', cursor: 'pointer' }}>
            {label}
          </button>
        ))}
      </div>
 
      <div style={{ padding: '0 1.25rem' }}>
        {loading ? (
          <div style={{ textAlign: 'center', padding: '4rem 0' }}>
            <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>🎫</div>
            <p style={{ color: '#94a3b8' }}>Loading your bookings...</p>
          </div>
        ) : filtered.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '4rem 0' }}>
            <div style={{ width: '80px', height: '80px', borderRadius: '24px', background: 'linear-gradient(135deg, #2563eb22, #db277722)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '2.5rem', margin: '0 auto 1.25rem' }}>🎫</div>
            <p style={{ fontFamily: 'Nunito, sans-serif', fontWeight: 900, fontSize: '1.2rem', color: '#1e293b', margin: '0 0 0.4rem' }}>No bookings yet!</p>
            <p style={{ color: '#94a3b8', fontSize: '0.88rem', margin: '0 0 1.5rem' }}>Explore play zones and book your first adventure</p>
            <button onClick={() => router.push('/home')}
              style={{ background: 'linear-gradient(135deg, #2563eb, #db2777)', color: 'white', border: 'none', borderRadius: '14px', padding: '0.85rem 2rem', fontFamily: 'Nunito, sans-serif', fontWeight: 900, fontSize: '0.95rem', cursor: 'pointer', boxShadow: '0 8px 20px rgba(37,99,235,0.3)' }}>
              Explore Zones →
            </button>
          </div>
        ) : (
          filtered.map(b => {
            const color = CATEGORY_COLOR[b.zone_category] || '#2563eb'
            const emoji = CATEGORY_EMOJI[b.zone_category] || '🎯'
            const isConfirmed = b.status === 'confirmed'
            return (
              <div key={b.id} style={{ background: 'white', borderRadius: '20px', marginBottom: '1rem', overflow: 'hidden', boxShadow: '0 4px 16px rgba(0,0,0,0.07)', border: `1px solid ${color}22` }}>
                {/* Top color strip */}
                <div style={{ height: '4px', background: `linear-gradient(90deg, ${color}, ${color}88)` }} />
                <div style={{ padding: '1rem' }}>
                  {/* Zone info */}
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem', marginBottom: '0.85rem' }}>
                    <div style={{ width: '50px', height: '50px', borderRadius: '15px', background: `${color}18`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.6rem', flexShrink: 0 }}>{emoji}</div>
                    <div style={{ flex: 1 }}>
                      <p style={{ fontFamily: 'Nunito, sans-serif', fontWeight: 900, color: '#1e293b', margin: '0 0 2px', fontSize: '1rem' }}>{b.zone_name}</p>
                      <p style={{ color: '#64748b', fontSize: '0.8rem', margin: 0 }}>📅 {b.booking_date} · ⏰ {b.slot_time}</p>
                    </div>
                    <span style={{ background: isConfirmed ? '#dcfce7' : '#f1f5f9', color: isConfirmed ? '#16a34a' : '#64748b', padding: '4px 10px', borderRadius: '50px', fontSize: '0.72rem', fontWeight: 700, flexShrink: 0 }}>
                      {isConfirmed ? '✓ Confirmed' : b.status}
                    </span>
                  </div>
 
                  {/* Details strip */}
                  <div style={{ background: '#f8f7ff', borderRadius: '14px', padding: '0.75rem 1rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.75rem' }}>
                    <div>
                      <p style={{ color: '#94a3b8', fontSize: '0.7rem', margin: '0 0 2px' }}>Booking ID</p>
                      <p style={{ fontFamily: 'Nunito, sans-serif', fontWeight: 800, color: '#1e293b', fontSize: '0.88rem', margin: 0 }}>{b.id.slice(0,8).toUpperCase()}</p>
                    </div>
                    <div style={{ textAlign: 'center' }}>
                      <p style={{ color: '#94a3b8', fontSize: '0.7rem', margin: '0 0 2px' }}>Guests</p>
                      <p style={{ fontFamily: 'Nunito, sans-serif', fontWeight: 800, color: '#1e293b', fontSize: '0.88rem', margin: 0 }}>{b.guests} 👥</p>
                    </div>
                    <div style={{ textAlign: 'right' }}>
                      <p style={{ color: '#94a3b8', fontSize: '0.7rem', margin: '0 0 2px' }}>Total Paid</p>
                      <p style={{ fontFamily: 'Nunito, sans-serif', fontWeight: 900, color: color, fontSize: '1rem', margin: 0 }}>₹{b.total}</p>
                    </div>
                  </div>
 
                  <p style={{ color: '#94a3b8', fontSize: '0.75rem', textAlign: 'center', margin: 0 }}>📲 QR ticket sent to your email</p>
                </div>
              </div>
            )
          })
        )}
      </div>
 
      {/* Bottom Nav */}
      <div style={bottomNav}>
        {[['🏠', 'Home', '/home'], ['🎫', 'Bookings', '/bookings'], ['👤', 'Profile', '/profile']].map(([icon, label, path]) => {
          const isActive = path === '/bookings'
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