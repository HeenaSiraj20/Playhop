'use client'
import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { createClient } from '@/lib/supabase'

export default function LoginPage() {
  const router = useRouter()
  const supabase = createClient()
  const [email, setEmail] = useState('')
  const [loading, setLoading] = useState(false)
  const [sent, setSent] = useState(false)
  const [error, setError] = useState('')

  const handleLogin = async () => {
    if (!email) return
    setLoading(true)
    setError('')
    const { error } = await supabase.auth.signInWithOtp({
      email,
      options: { emailRedirectTo: `${window.location.origin}/auth/callback` }
    })
    if (error) setError(error.message)
    else setSent(true)
    setLoading(false)
  }

  const fonts = <link href="https://fonts.googleapis.com/css2?family=Nunito:wght@700;800;900&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap" rel="stylesheet" />

  if (sent) return (
    <div style={{ minHeight: '100vh', background: '#f8f7ff', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '2rem', textAlign: 'center', fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
      {fonts}
      <div style={{ width: '80px', height: '80px', borderRadius: '24px', background: 'linear-gradient(135deg, #2563eb, #db2777)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '2.5rem', marginBottom: '1.5rem', boxShadow: '0 8px 24px rgba(37,99,235,0.3)' }}>📧</div>
      <h2 style={{ fontFamily: 'Nunito, sans-serif', fontWeight: 900, fontSize: '1.8rem', color: '#1e293b', margin: '0 0 0.5rem' }}>Check your inbox!</h2>
      <p style={{ color: '#64748b', margin: '0 0 0.5rem' }}>Magic link sent to</p>
      <p style={{ fontFamily: 'Nunito, sans-serif', fontWeight: 800, color: '#2563eb', fontSize: '1rem', margin: '0 0 2rem' }}>{email}</p>
      <div style={{ background: 'white', borderRadius: '16px', padding: '1rem 1.5rem', boxShadow: '0 2px 12px rgba(0,0,0,0.06)', maxWidth: '300px' }}>
        <p style={{ color: '#64748b', fontSize: '0.85rem', margin: 0, lineHeight: 1.6 }}>Click the link in the email to sign in. Check your spam folder if you don't see it.</p>
      </div>
    </div>
  )

  return (
    <div style={{ minHeight: '100vh', background: '#f8f7ff', fontFamily: "'Plus Jakarta Sans', sans-serif", display: 'flex', flexDirection: 'column' }}>
      {fonts}

      {/* Top hero */}
      <div style={{ background: 'linear-gradient(135deg, #2563eb 0%, #db2777 100%)', padding: '3rem 1.5rem 2.5rem', borderRadius: '0 0 36px 36px', position: 'relative', overflow: 'hidden' }}>
        {/* Background pattern */}
        <div style={{ position: 'absolute', inset: 0, opacity: 0.08 }}>
          {['❄️','🎢','🎮','🧗','⚽','🌊','🎬','🏎️'].map((e, i) => (
            <span key={i} style={{ position: 'absolute', fontSize: '2rem', top: `${10 + i * 11}%`, left: `${5 + i * 12}%` }}>{e}</span>
          ))}
        </div>
        <div style={{ position: 'relative', zIndex: 1, textAlign: 'center' }}>
          <div style={{ width: '72px', height: '72px', borderRadius: '22px', background: 'rgba(255,255,255,0.2)', border: '2px solid rgba(255,255,255,0.3)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '2.2rem', margin: '0 auto 1rem', backdropFilter: 'blur(10px)' }}>🎯</div>
          <h1 style={{ fontFamily: 'Nunito, sans-serif', fontWeight: 900, fontSize: '2.8rem', color: 'white', margin: '0 0 0.4rem', letterSpacing: '-1px' }}>PlayHop</h1>
          <p style={{ color: 'rgba(255,255,255,0.8)', fontSize: '0.95rem', margin: 0 }}>Discover · Book · Play</p>
        </div>
      </div>

      {/* Login form */}
      <div style={{ flex: 1, padding: '2rem 1.5rem' }}>
        <h2 style={{ fontFamily: 'Nunito, sans-serif', fontWeight: 900, fontSize: '1.6rem', color: '#1e293b', margin: '0 0 0.4rem' }}>Welcome back! 👋</h2>
        <p style={{ color: '#64748b', fontSize: '0.88rem', margin: '0 0 1.75rem' }}>Enter your email to get a secure magic link</p>

        {error && (
          <div style={{ background: '#fef2f2', border: '1px solid #fecaca', borderRadius: '12px', padding: '0.75rem 1rem', marginBottom: '1rem', color: '#dc2626', fontSize: '0.85rem' }}>
            {error}
          </div>
        )}

        <label style={{ fontFamily: 'Nunito, sans-serif', fontWeight: 700, color: '#475569', fontSize: '0.82rem', display: 'block', marginBottom: '0.4rem' }}>Email Address</label>
        <input value={email} onChange={e => setEmail(e.target.value)} placeholder="your@email.com" type="email"
          onKeyDown={e => e.key === 'Enter' && handleLogin()}
          style={{ width: '100%', padding: '0.9rem 1rem', borderRadius: '14px', border: '2px solid #e2e8f0', outline: 'none', fontFamily: 'Plus Jakarta Sans, sans-serif', fontSize: '0.95rem', marginBottom: '1rem', boxSizing: 'border-box', background: 'white', transition: 'border-color 0.2s' }}
          onFocus={e => e.target.style.borderColor = '#2563eb'}
          onBlur={e => e.target.style.borderColor = '#e2e8f0'} />

        <button onClick={handleLogin} disabled={!email || loading}
          style={{ width: '100%', padding: '0.95rem', borderRadius: '14px', border: 'none', background: email && !loading ? 'linear-gradient(135deg, #2563eb, #db2777)' : '#e2e8f0', color: email && !loading ? 'white' : '#94a3b8', fontFamily: 'Nunito, sans-serif', fontWeight: 900, fontSize: '1rem', cursor: email ? 'pointer' : 'not-allowed', boxShadow: email ? '0 8px 24px rgba(37,99,235,0.3)' : 'none', transition: 'all 0.2s' }}>
          {loading ? 'Sending...' : 'Send Magic Link ✨'}
        </button>

        {/* Feature pills */}
        <div style={{ marginTop: '2rem' }}>
          <p style={{ fontFamily: 'Nunito, sans-serif', fontWeight: 800, color: '#1e293b', fontSize: '0.9rem', marginBottom: '0.75rem' }}>Why PlayHop?</p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
            {[
              ['🎯', '30+ Play Zones', 'Snow parks, amusement, gaming & more', '#2563eb'],
              ['⚡', 'Instant Booking', 'Book in under 2 minutes', '#db2777'],
              ['🔒', 'Secure Payments', 'UPI, Card & Wallet via Razorpay', '#7c3aed'],
              ['🎫', 'Digital Tickets', 'QR code sent instantly to email', '#059669'],
            ].map(([icon, title, sub, color]) => (
              <div key={title} style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', background: 'white', borderRadius: '14px', padding: '0.75rem 1rem', boxShadow: '0 2px 8px rgba(0,0,0,0.05)', border: `1px solid ${color}18` }}>
                <div style={{ width: '38px', height: '38px', borderRadius: '11px', background: `${color}18`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.2rem', flexShrink: 0 }}>{icon}</div>
                <div>
                  <p style={{ fontFamily: 'Nunito, sans-serif', fontWeight: 800, color: '#1e293b', fontSize: '0.88rem', margin: '0 0 1px' }}>{title}</p>
                  <p style={{ color: '#94a3b8', fontSize: '0.75rem', margin: 0 }}>{sub}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <p style={{ textAlign: 'center', color: '#cbd5e1', fontSize: '0.75rem', marginTop: '1.5rem' }}>
          By continuing, you agree to PlayHop's Terms & Privacy Policy
        </p>
      </div>
    </div>
  )
}