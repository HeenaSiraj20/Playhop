'use client'
import { useState } from 'react'
import { useRouter } from 'next/navigation'
import zones from '@/data/bangalore-zones.json'
import { openRazorpayCheckout } from '@/lib/razorpay'
import { createClient } from '@/lib/supabase'
 
export default function ZonePage({ params }) {
  const router = useRouter()
  const { slug } = params
  const zone = zones.find(z => z.slug === slug)
 
  const [step, setStep] = useState(1)
  const [activeImg, setActiveImg] = useState(0)
  const [date, setDate] = useState('')
  const [slot, setSlot] = useState('')
  const [guests, setGuests] = useState(1)
  const [loading, setLoading] = useState(false)
  const [bookingId, setBookingId] = useState('')
  const [activeTab, setActiveTab] = useState('info')
 
  if (!zone) return (
    <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#fff9f5' }}>
      <p style={{ fontFamily: 'sans-serif', color: '#9ca3af' }}>Zone not found</p>
    </div>
  )
 
  const subtotal = zone.pricing.adult * guests
  const gst = Math.round(subtotal * 0.18)
  const total = subtotal + gst
  const today = new Date().toISOString().split('T')[0]
  const color = zone.color || '#f97316'
 
  const handlePayment = async () => {
    setLoading(true)
    const supabase = createClient()
    const { data: { user } } = await supabase.auth.getUser()
    try {
      const res = await fetch('/api/payment/create-order', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ amount: total, zoneId: zone.id })
      })
      const { orderId } = await res.json()
      openRazorpayCheckout({
        orderId, amount: total,
        description: `${zone.name} — ${date} ${slot}`,
        prefill: { phone: user?.phone, name: user?.user_metadata?.full_name },
        onSuccess: async (payment) => {
          const supabase = createClient()
          const { data } = await supabase.from('bookings').insert({
            user_id: user.id, zone_id: zone.id, zone_name: zone.name,
            zone_slug: zone.slug, zone_category: zone.category,
            booking_date: date, slot_time: slot, guests,
            subtotal, gst, total,
            razorpay_order_id: payment.razorpay_order_id,
            razorpay_payment_id: payment.razorpay_payment_id,
            status: 'confirmed'
          }).select().single()
          if (data) setBookingId(data.id)
          setStep(4); setLoading(false)
        },
        onFailure: (msg) => { alert(`Payment failed: ${msg}`); setLoading(false) }
      })
    } catch (err) { console.error(err); setLoading(false) }
  }
 
  // FONTS
  const fonts = <link href="https://fonts.googleapis.com/css2?family=Nunito:wght@700;800;900&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap" rel="stylesheet" />
 
  // BOTTOM NAV
  const BottomNav = () => (
    <div style={{ position: 'fixed', bottom: 0, left: 0, right: 0, background: 'white', borderTop: '1px solid #f3f4f6', display: 'flex', justifyContent: 'space-around', padding: '0.75rem 0', boxShadow: '0 -4px 12px rgba(0,0,0,0.06)', zIndex: 50 }}>
      {[['🏠', 'Home', '/home'], ['🎫', 'Bookings', '/bookings'], ['👤', 'Profile', '/profile']].map(([icon, label, path]) => (
        <button key={path} onClick={() => router.push(path)}
          style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '2px', background: 'none', border: 'none', cursor: 'pointer', color: '#9ca3af', fontFamily: 'Plus Jakarta Sans, sans-serif', fontSize: '0.72rem', fontWeight: 600 }}>
          <span style={{ fontSize: '1.4rem' }}>{icon}</span>{label}
        </button>
      ))}
    </div>
  )
 
  // CONFIRMATION SCREEN
  if (step === 4) return (
    <div style={{ minHeight: '100vh', background: '#fff9f5', fontFamily: "'Plus Jakarta Sans', sans-serif", display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '2rem', textAlign: 'center' }}>
      {fonts}
      <div style={{ fontSize: '4rem', marginBottom: '1rem' }}>🎉</div>
      <h2 style={{ fontFamily: 'Nunito, sans-serif', fontWeight: 900, fontSize: '2rem', color: '#374151', margin: '0 0 0.5rem' }}>Booking Confirmed!</h2>
      <p style={{ color: '#9ca3af', margin: '0 0 0.25rem' }}>{zone.name}</p>
      <p style={{ color: '#9ca3af', fontSize: '0.85rem', marginBottom: '2rem' }}>{date} · {slot} · {guests} guest{guests > 1 ? 's' : ''}</p>
      <div style={{ background: 'white', borderRadius: '20px', padding: '1.5rem', width: '100%', maxWidth: '320px', boxShadow: '0 4px 20px rgba(0,0,0,0.08)', marginBottom: '1.5rem' }}>
        <div style={{ width: '56px', height: '56px', borderRadius: '16px', background: `${color}22`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.8rem', margin: '0 auto 1rem' }}>{zone.emoji}</div>
        <p style={{ color: '#9ca3af', fontSize: '0.75rem', margin: '0 0 4px' }}>Booking ID</p>
        <p style={{ fontFamily: 'Nunito, sans-serif', fontWeight: 900, color: color, fontSize: '1.2rem', margin: '0 0 1rem' }}>{bookingId?.slice(0,8).toUpperCase() || 'PZ' + Math.random().toString(36).substr(2,6).toUpperCase()}</p>
        <div style={{ borderTop: '1px solid #f3f4f6', paddingTop: '0.75rem', display: 'flex', justifyContent: 'space-between' }}>
          <span style={{ color: '#9ca3af', fontSize: '0.85rem' }}>Total Paid</span>
          <span style={{ fontFamily: 'Nunito, sans-serif', fontWeight: 900, color: color, fontSize: '1.1rem' }}>₹{total}</span>
        </div>
        <p style={{ color: '#9ca3af', fontSize: '0.75rem', textAlign: 'center', marginTop: '0.75rem' }}>📲 QR ticket sent to your email</p>
      </div>
      <button onClick={() => router.push('/bookings')}
        style={{ background: `linear-gradient(135deg, ${color}, ${color}bb)`, color: 'white', border: 'none', borderRadius: '14px', padding: '0.9rem 2rem', fontFamily: 'Nunito, sans-serif', fontWeight: 800, fontSize: '1rem', cursor: 'pointer', width: '100%', maxWidth: '320px' }}>
        View My Bookings →
      </button>
    </div>
  )
 
  return (
    <div style={{ minHeight: '100vh', background: '#fff9f5', fontFamily: "'Plus Jakarta Sans', sans-serif", paddingBottom: '80px' }}>
      {fonts}
 
      {/* Image Gallery */}
      <div style={{ position: 'relative' }}>
        <div style={{ height: '260px', overflow: 'hidden', position: 'relative' }}>
          <img src={zone.images[activeImg]} alt={zone.name}
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            onError={e => { e.target.style.display = 'none' }} />
          <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(0,0,0,0.65) 0%, transparent 55%)' }} />
          {/* Back button */}
          <button onClick={() => step > 1 ? setStep(step - 1) : router.back()}
            style={{ position: 'absolute', top: '1rem', left: '1rem', width: '40px', height: '40px', borderRadius: '12px', background: 'rgba(255,255,255,0.9)', border: 'none', cursor: 'pointer', fontSize: '1.1rem', fontWeight: 700, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>←</button>
          {/* Category badge */}
          <div style={{ position: 'absolute', top: '1rem', right: '1rem' }}>
            <span style={{ background: color, color: 'white', padding: '4px 12px', borderRadius: '50px', fontSize: '0.75rem', fontWeight: 700 }}>{zone.emoji} {zone.category}</span>
          </div>
          {/* Zone name */}
          <div style={{ position: 'absolute', bottom: '1rem', left: '1rem', right: '1rem' }}>
            <h1 style={{ fontFamily: 'Nunito, sans-serif', fontWeight: 900, fontSize: '1.6rem', color: 'white', margin: '0 0 0.2rem', textShadow: '0 2px 8px rgba(0,0,0,0.4)' }}>{zone.name}</h1>
            <div style={{ display: 'flex', gap: '1rem', color: 'rgba(255,255,255,0.85)', fontSize: '0.82rem' }}>
              <span>📍 {zone.location.area}</span>
              <span>⭐ {zone.rating} ({(zone.review_count/1000).toFixed(1)}k)</span>
            </div>
          </div>
          {/* Image dots */}
          <div style={{ position: 'absolute', bottom: '0.5rem', right: '1rem', display: 'flex', gap: '4px' }}>
            {zone.images.map((_, i) => (
              <button key={i} onClick={() => setActiveImg(i)}
                style={{ width: i === activeImg ? '18px' : '6px', height: '6px', borderRadius: '3px', background: i === activeImg ? 'white' : 'rgba(255,255,255,0.5)', border: 'none', cursor: 'pointer', transition: 'all 0.2s', padding: 0 }} />
            ))}
          </div>
        </div>
 
        {/* Image thumbnails */}
        <div style={{ display: 'flex', gap: '0.5rem', padding: '0.75rem 1rem', background: 'white', borderBottom: '1px solid #f3f4f6', overflowX: 'auto' }}>
          {zone.images.map((img, i) => (
            <button key={i} onClick={() => setActiveImg(i)}
              style={{ width: '70px', height: '52px', borderRadius: '10px', overflow: 'hidden', flexShrink: 0, border: `2px solid ${i === activeImg ? color : 'transparent'}`, cursor: 'pointer', padding: 0 }}>
              <img src={img} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            </button>
          ))}
          <a href={`https://www.google.com/maps?q=${zone.location.lat},${zone.location.lng}`} target="_blank"
            style={{ width: '70px', height: '52px', borderRadius: '10px', background: '#eff6ff', border: '2px solid transparent', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', flexShrink: 0, textDecoration: 'none' }}>
            <span style={{ fontSize: '1.2rem' }}>🗺️</span>
            <span style={{ color: '#3b82f6', fontSize: '0.65rem', fontWeight: 700 }}>Map</span>
          </a>
        </div>
      </div>
 
      {step === 1 && (
        <div>
          {/* Price bar */}
          <div style={{ background: 'white', padding: '0.75rem 1rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid #f3f4f6' }}>
            <div style={{ display: 'flex', gap: '1rem', fontSize: '0.82rem', color: '#6b7280' }}>
              <span>⏰ {zone.timings.open}–{zone.timings.close}</span>
              <span>👥 {zone.age_limit}</span>
            </div>
            <div style={{ textAlign: 'right' }}>
              <span style={{ fontFamily: 'Nunito, sans-serif', fontWeight: 900, fontSize: '1.3rem', color: color }}>₹{zone.pricing.adult}</span>
              <span style={{ color: '#9ca3af', fontSize: '0.75rem' }}>/person</span>
            </div>
          </div>
 
          {/* Pricing pills */}
          <div style={{ display: 'flex', gap: '0.6rem', padding: '0.75rem 1rem', background: 'white', borderBottom: '1px solid #f3f4f6', overflowX: 'auto' }}>
            {[['👤 Adult', zone.pricing.adult], ['🧒 Child', zone.pricing.child], ['💑 Couple', zone.pricing.couple]].map(([label, price]) => (
              <div key={label} style={{ flexShrink: 0, background: `${color}12`, border: `1px solid ${color}33`, borderRadius: '14px', padding: '0.5rem 1rem', textAlign: 'center' }}>
                <p style={{ color: '#6b7280', fontSize: '0.72rem', margin: '0 0 2px' }}>{label}</p>
                <p style={{ fontFamily: 'Nunito, sans-serif', fontWeight: 900, color: color, fontSize: '1rem', margin: 0 }}>₹{price}</p>
              </div>
            ))}
          </div>
 
          {/* Tabs */}
          <div style={{ display: 'flex', background: 'white', borderBottom: '1px solid #f3f4f6' }}>
            {[['info', '📋 Info'], ['reviews', '⭐ Reviews'], ['location', '🗺️ Location']].map(([tab, label]) => (
              <button key={tab} onClick={() => setActiveTab(tab)}
                style={{ flex: 1, padding: '0.85rem', background: 'none', border: 'none', borderBottom: `3px solid ${activeTab === tab ? color : 'transparent'}`, color: activeTab === tab ? color : '#9ca3af', fontFamily: 'Plus Jakarta Sans, sans-serif', fontWeight: 600, fontSize: '0.82rem', cursor: 'pointer' }}>
                {label}
              </button>
            ))}
          </div>
 
          <div style={{ padding: '1.25rem' }}>
            {activeTab === 'info' && (
              <div>
                <p style={{ color: '#6b7280', lineHeight: 1.7, marginBottom: '1.25rem', fontSize: '0.9rem' }}>{zone.description}</p>
 
                {/* Tags */}
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem', marginBottom: '1.25rem' }}>
                  {zone.tags.map(t => (
                    <span key={t} style={{ background: `${color}18`, color: color, padding: '4px 12px', borderRadius: '50px', fontSize: '0.75rem', fontWeight: 700 }}>{t}</span>
                  ))}
                </div>
 
                {/* Highlights */}
                <div style={{ background: 'white', borderRadius: '16px', padding: '1rem', marginBottom: '1rem', boxShadow: '0 2px 8px rgba(0,0,0,0.06)' }}>
                  <p style={{ fontFamily: 'Nunito, sans-serif', fontWeight: 800, color: '#374151', marginBottom: '0.75rem' }}>✨ Highlights</p>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
                    {zone.highlights.map(h => (
                      <div key={h} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.6rem' }}>
                        <div style={{ width: '20px', height: '20px', borderRadius: '50%', background: `${color}22`, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, marginTop: '1px' }}>
                          <span style={{ color: color, fontSize: '9px' }}>✦</span>
                        </div>
                        <span style={{ color: '#4b5563', fontSize: '0.85rem', lineHeight: 1.5 }}>{h}</span>
                      </div>
                    ))}
                  </div>
                </div>
 
                {/* Amenities */}
                <div style={{ background: 'white', borderRadius: '16px', padding: '1rem', marginBottom: '1rem', boxShadow: '0 2px 8px rgba(0,0,0,0.06)' }}>
                  <p style={{ fontFamily: 'Nunito, sans-serif', fontWeight: 800, color: '#374151', marginBottom: '0.75rem' }}>🏪 Amenities</p>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.5rem' }}>
                    {zone.amenities.map(a => (
                      <div key={a} style={{ background: '#f9fafb', borderRadius: '10px', padding: '0.5rem 0.75rem', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                        <span style={{ color: '#10b981', fontWeight: 700, fontSize: '0.75rem' }}>✓</span>
                        <span style={{ color: '#4b5563', fontSize: '0.78rem' }}>{a}</span>
                      </div>
                    ))}
                  </div>
                </div>
 
                {/* What to carry */}
                <div style={{ background: 'white', borderRadius: '16px', padding: '1rem', marginBottom: '1rem', boxShadow: '0 2px 8px rgba(0,0,0,0.06)' }}>
                  <p style={{ fontFamily: 'Nunito, sans-serif', fontWeight: 800, color: '#374151', marginBottom: '0.75rem' }}>🎒 What to Carry</p>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }}>
                    {zone.what_to_carry.map(w => (
                      <span key={w} style={{ background: '#fefce8', border: '1px solid #fef08a', color: '#854d0e', padding: '4px 10px', borderRadius: '50px', fontSize: '0.75rem', fontWeight: 600 }}>📦 {w}</span>
                    ))}
                  </div>
                </div>
 
                {/* Timings */}
                <div style={{ background: 'white', borderRadius: '16px', padding: '1rem', boxShadow: '0 2px 8px rgba(0,0,0,0.06)' }}>
                  <p style={{ fontFamily: 'Nunito, sans-serif', fontWeight: 800, color: '#374151', marginBottom: '0.75rem' }}>🕐 Timings</p>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                    <span style={{ color: '#6b7280', fontSize: '0.85rem' }}>Open hours</span>
                    <span style={{ fontFamily: 'Nunito, sans-serif', fontWeight: 800, color: '#374151', fontSize: '0.9rem' }}>{zone.timings.open} – {zone.timings.close}</span>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.75rem' }}>
                    <span style={{ color: '#6b7280', fontSize: '0.85rem' }}>Session duration</span>
                    <span style={{ fontFamily: 'Nunito, sans-serif', fontWeight: 800, color: '#374151', fontSize: '0.9rem' }}>{zone.timings.slot_duration_mins} mins</span>
                  </div>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }}>
                    {zone.timings.days_open.map(d => (
                      <span key={d} style={{ background: '#f0fdf4', border: '1px solid #bbf7d0', color: '#15803d', padding: '3px 10px', borderRadius: '50px', fontSize: '0.72rem', fontWeight: 600 }}>{d.slice(0,3)}</span>
                    ))}
                  </div>
                </div>
              </div>
            )}
 
            {activeTab === 'reviews' && (
              <div>
                {/* Rating summary */}
                <div style={{ background: 'white', borderRadius: '16px', padding: '1rem', marginBottom: '1rem', boxShadow: '0 2px 8px rgba(0,0,0,0.06)', display: 'flex', gap: '1rem', alignItems: 'center' }}>
                  <div style={{ textAlign: 'center', minWidth: '70px' }}>
                    <p style={{ fontFamily: 'Nunito, sans-serif', fontWeight: 900, fontSize: '3rem', color: color, margin: 0, lineHeight: 1 }}>{zone.rating}</p>
                    <div style={{ display: 'flex', justifyContent: 'center', gap: '1px', margin: '4px 0' }}>
                      {[1,2,3,4,5].map(i => <span key={i} style={{ color: i <= Math.floor(zone.rating) ? '#fbbf24' : '#e5e7eb', fontSize: '12px' }}>★</span>)}
                    </div>
                    <p style={{ color: '#9ca3af', fontSize: '0.7rem', margin: 0 }}>{zone.review_count.toLocaleString()}</p>
                  </div>
                  <div style={{ flex: 1 }}>
                    {[5,4,3,2,1].map(star => {
                      const pct = star === 5 ? 60 : star === 4 ? 25 : star === 3 ? 10 : star === 2 ? 3 : 2
                      return (
                        <div key={star} style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '4px' }}>
                          <span style={{ color: '#fbbf24', fontSize: '11px', width: '10px' }}>{star}</span>
                          <div style={{ flex: 1, height: '6px', background: '#f3f4f6', borderRadius: '3px', overflow: 'hidden' }}>
                            <div style={{ width: `${pct}%`, height: '100%', background: color, borderRadius: '3px' }} />
                          </div>
                        </div>
                      )
                    })}
                  </div>
                </div>
 
                {/* Reviews */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                  {zone.reviews.map((r, i) => (
                    <div key={i} style={{ background: 'white', borderRadius: '16px', padding: '1rem', boxShadow: '0 2px 8px rgba(0,0,0,0.06)' }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.6rem' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                          <div style={{ width: '36px', height: '36px', borderRadius: '10px', background: color, display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontFamily: 'Nunito, sans-serif', fontWeight: 900, fontSize: '1rem' }}>
                            {r.name[0]}
                          </div>
                          <div>
                            <p style={{ fontFamily: 'Nunito, sans-serif', fontWeight: 800, color: '#374151', fontSize: '0.9rem', margin: 0 }}>{r.name}</p>
                            <p style={{ color: '#9ca3af', fontSize: '0.72rem', margin: 0 }}>{r.date}</p>
                          </div>
                        </div>
                        <div style={{ display: 'flex', gap: '1px' }}>
                          {[1,2,3,4,5].map(i => <span key={i} style={{ color: i <= r.rating ? '#fbbf24' : '#e5e7eb', fontSize: '12px' }}>★</span>)}
                        </div>
                      </div>
                      <p style={{ color: '#4b5563', fontSize: '0.85rem', lineHeight: 1.6, margin: 0, fontStyle: 'italic' }}>"{r.comment}"</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
 
            {activeTab === 'location' && (
              <div>
                <div style={{ background: 'white', borderRadius: '16px', padding: '1rem', marginBottom: '1rem', boxShadow: '0 2px 8px rgba(0,0,0,0.06)' }}>
                  <p style={{ fontFamily: 'Nunito, sans-serif', fontWeight: 800, color: '#374151', marginBottom: '0.5rem' }}>📍 Address</p>
                  <p style={{ color: '#4b5563', fontSize: '0.9rem', margin: '0 0 0.25rem' }}>{zone.location.address}</p>
                  <p style={{ color: '#6b7280', fontSize: '0.85rem', margin: 0 }}>{zone.location.city} – {zone.location.pincode}</p>
                </div>
                <a href={`https://www.google.com/maps?q=${zone.location.lat},${zone.location.lng}`} target="_blank"
                  style={{ display: 'block', background: 'white', borderRadius: '16px', overflow: 'hidden', marginBottom: '1rem', boxShadow: '0 2px 8px rgba(0,0,0,0.06)', textDecoration: 'none' }}>
                  <div style={{ height: '140px', background: '#eff6ff', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
                    <span style={{ fontSize: '3rem', marginBottom: '0.5rem' }}>🗺️</span>
                    <p style={{ fontFamily: 'Nunito, sans-serif', fontWeight: 800, color: '#3b82f6', margin: 0 }}>Open in Google Maps</p>
                    <p style={{ color: '#6b7280', fontSize: '0.8rem', margin: '0.25rem 0 0' }}>{zone.location.area}, Bangalore</p>
                  </div>
                </a>
                <div style={{ background: 'white', borderRadius: '16px', padding: '1rem', boxShadow: '0 2px 8px rgba(0,0,0,0.06)' }}>
                  <p style={{ fontFamily: 'Nunito, sans-serif', fontWeight: 800, color: '#374151', marginBottom: '0.75rem' }}>🚌 How to Reach</p>
                  {[['🚗', 'By Car', 'Use Google Maps for live directions'], ['🚌', 'By Bus', 'BMTC buses from City center'], ['🛺', 'By Auto', 'Available from nearest metro'], ['🚇', 'By Metro', 'Check nearest stop on Maps']].map(([icon, mode, desc]) => (
                    <div key={mode} style={{ display: 'flex', gap: '0.75rem', marginBottom: '0.6rem' }}>
                      <span style={{ fontSize: '1.1rem' }}>{icon}</span>
                      <div>
                        <span style={{ fontWeight: 600, color: '#374151', fontSize: '0.85rem' }}>{mode} — </span>
                        <span style={{ color: '#6b7280', fontSize: '0.85rem' }}>{desc}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
 
          {/* Book button */}
          <div style={{ padding: '0 1.25rem 1.25rem' }}>
            <button onClick={() => setStep(2)}
              style={{ width: '100%', padding: '1rem', borderRadius: '16px', border: 'none', background: `linear-gradient(135deg, ${color}, ${color}bb)`, color: 'white', fontFamily: 'Nunito, sans-serif', fontWeight: 900, fontSize: '1.1rem', cursor: 'pointer', boxShadow: `0 8px 24px ${color}44` }}>
              Book Now — ₹{zone.pricing.adult}/person →
            </button>
          </div>
        </div>
      )}
 
      {step === 2 && (
        <div style={{ padding: '1.25rem' }}>
          <h2 style={{ fontFamily: 'Nunito, sans-serif', fontWeight: 900, color: '#374151', marginBottom: '1.25rem' }}>📅 Select Date & Slot</h2>
 
          <label style={{ fontFamily: 'Nunito, sans-serif', fontWeight: 700, color: '#6b7280', fontSize: '0.85rem', display: 'block', marginBottom: '0.5rem' }}>Choose Date</label>
          <input type="date" min={today} value={date} onChange={e => setDate(e.target.value)}
            style={{ width: '100%', padding: '0.9rem 1rem', borderRadius: '14px', border: '2px solid #f3f4f6', outline: 'none', fontFamily: 'Plus Jakarta Sans, sans-serif', fontSize: '1rem', marginBottom: '1.25rem', boxSizing: 'border-box', background: 'white' }} />
 
          <label style={{ fontFamily: 'Nunito, sans-serif', fontWeight: 700, color: '#6b7280', fontSize: '0.85rem', display: 'block', marginBottom: '0.5rem' }}>Select Time Slot ({zone.timings.slot_duration_mins} min session)</label>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '0.5rem', marginBottom: '1.25rem' }}>
            {zone.timings.slots.map(t => (
              <button key={t} onClick={() => setSlot(t)}
                style={{ padding: '0.6rem', borderRadius: '12px', border: `2px solid ${slot === t ? color : '#f3f4f6'}`, background: slot === t ? color : 'white', color: slot === t ? 'white' : '#6b7280', fontFamily: 'Plus Jakarta Sans, sans-serif', fontWeight: 600, fontSize: '0.85rem', cursor: 'pointer' }}>
                {t}
              </button>
            ))}
          </div>
 
          <label style={{ fontFamily: 'Nunito, sans-serif', fontWeight: 700, color: '#6b7280', fontSize: '0.85rem', display: 'block', marginBottom: '0.5rem' }}>Number of Guests</label>
          <div style={{ background: 'white', borderRadius: '16px', padding: '1rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.25rem', boxShadow: '0 2px 8px rgba(0,0,0,0.06)' }}>
            <button onClick={() => setGuests(Math.max(1, guests - 1))}
              style={{ width: '40px', height: '40px', borderRadius: '12px', background: `${color}22`, border: 'none', color: color, fontSize: '1.4rem', fontWeight: 700, cursor: 'pointer' }}>−</button>
            <div style={{ textAlign: 'center' }}>
              <p style={{ fontFamily: 'Nunito, sans-serif', fontWeight: 900, fontSize: '2rem', color: '#374151', margin: 0 }}>{guests}</p>
              <p style={{ color: '#9ca3af', fontSize: '0.75rem', margin: 0 }}>guest{guests > 1 ? 's' : ''}</p>
            </div>
            <button onClick={() => setGuests(Math.min(20, guests + 1))}
              style={{ width: '40px', height: '40px', borderRadius: '12px', background: `${color}22`, border: 'none', color: color, fontSize: '1.4rem', fontWeight: 700, cursor: 'pointer' }}>+</button>
          </div>
 
          {/* Price summary */}
          <div style={{ background: 'white', borderRadius: '16px', padding: '1rem', marginBottom: '1.25rem', boxShadow: '0 2px 8px rgba(0,0,0,0.06)' }}>
            <p style={{ fontFamily: 'Nunito, sans-serif', fontWeight: 800, color: '#374151', marginBottom: '0.75rem' }}>💰 Price Summary</p>
            <div style={{ display: 'flex', justifyContent: 'space-between', color: '#6b7280', fontSize: '0.85rem', marginBottom: '0.4rem' }}>
              <span>₹{zone.pricing.adult} × {guests} person{guests>1?'s':''}</span><span>₹{subtotal}</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', color: '#6b7280', fontSize: '0.85rem', marginBottom: '0.4rem' }}>
              <span>GST (18%)</span><span>₹{gst}</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', color: '#10b981', fontSize: '0.85rem', marginBottom: '0.75rem' }}>
              <span>Booking fee</span><span>FREE ✨</span>
            </div>
            <div style={{ borderTop: '1px solid #f3f4f6', paddingTop: '0.75rem', display: 'flex', justifyContent: 'space-between' }}>
              <span style={{ fontFamily: 'Nunito, sans-serif', fontWeight: 800, color: '#374151', fontSize: '1rem' }}>Total</span>
              <span style={{ fontFamily: 'Nunito, sans-serif', fontWeight: 900, color: color, fontSize: '1.2rem' }}>₹{total}</span>
            </div>
          </div>
 
          <button onClick={() => { if (date && slot) setStep(3) }} disabled={!date || !slot}
            style={{ width: '100%', padding: '1rem', borderRadius: '16px', border: 'none', background: date && slot ? `linear-gradient(135deg, ${color}, ${color}bb)` : '#f3f4f6', color: date && slot ? 'white' : '#9ca3af', fontFamily: 'Nunito, sans-serif', fontWeight: 900, fontSize: '1.05rem', cursor: date && slot ? 'pointer' : 'not-allowed' }}>
            Continue to Payment →
          </button>
        </div>
      )}
 
      {step === 3 && (
        <div style={{ padding: '1.25rem' }}>
          <h2 style={{ fontFamily: 'Nunito, sans-serif', fontWeight: 900, color: '#374151', marginBottom: '1.25rem' }}>💳 Payment</h2>
 
          {/* Order summary */}
          <div style={{ background: 'white', borderRadius: '16px', padding: '1rem', marginBottom: '1.25rem', boxShadow: '0 2px 8px rgba(0,0,0,0.06)', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <div style={{ width: '48px', height: '48px', borderRadius: '14px', background: `${color}22`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.5rem', flexShrink: 0 }}>{zone.emoji}</div>
            <div style={{ flex: 1 }}>
              <p style={{ fontFamily: 'Nunito, sans-serif', fontWeight: 800, color: '#374151', margin: '0 0 2px' }}>{zone.name}</p>
              <p style={{ color: '#9ca3af', fontSize: '0.8rem', margin: 0 }}>{date} · {slot} · {guests} guest{guests>1?'s':''}</p>
            </div>
            <p style={{ fontFamily: 'Nunito, sans-serif', fontWeight: 900, color: color, fontSize: '1.2rem', margin: 0 }}>₹{total}</p>
          </div>
 
          {/* Payment options */}
          <div style={{ background: 'white', borderRadius: '16px', padding: '1rem', marginBottom: '1.25rem', boxShadow: '0 2px 8px rgba(0,0,0,0.06)' }}>
            <p style={{ fontFamily: 'Nunito, sans-serif', fontWeight: 800, color: '#374151', marginBottom: '0.75rem' }}>Accepted Payments</p>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.5rem' }}>
              {[['📲', 'UPI / GPay', 'Instant'], ['💳', 'Debit / Credit', 'All cards'], ['👛', 'Paytm Wallet', 'Instant'], ['🏦', 'Net Banking', 'All banks']].map(([icon, name, sub]) => (
                <div key={name} style={{ background: '#f9fafb', borderRadius: '12px', padding: '0.6rem 0.75rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <span style={{ fontSize: '1.2rem' }}>{icon}</span>
                  <div>
                    <p style={{ fontWeight: 600, color: '#374151', fontSize: '0.78rem', margin: 0 }}>{name}</p>
                    <p style={{ color: '#9ca3af', fontSize: '0.7rem', margin: 0 }}>{sub}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
 
          <button onClick={handlePayment} disabled={loading}
            style={{ width: '100%', padding: '1rem', borderRadius: '16px', border: 'none', background: `linear-gradient(135deg, ${color}, ${color}bb)`, color: 'white', fontFamily: 'Nunito, sans-serif', fontWeight: 900, fontSize: '1.1rem', cursor: 'pointer', marginBottom: '0.5rem', boxShadow: `0 8px 24px ${color}44`, opacity: loading ? 0.7 : 1 }}>
            {loading ? '⏳ Processing...' : `Pay ₹${total} Securely 🔒`}
          </button>
          <p style={{ textAlign: 'center', color: '#9ca3af', fontSize: '0.78rem', margin: 0 }}>🔐 100% secure · Powered by Razorpay</p>
        </div>
      )}
    </div>
  )
}