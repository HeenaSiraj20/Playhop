
'use client'
import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { createClient } from '@/lib/supabase'
import zones from '@/data/bangalore-zones.json'
 
const CATEGORIES = [
  { name: 'All', emoji: '🎯' },
  { name: 'Snow & Ice', emoji: '❄️' },
  { name: 'Amusement Park', emoji: '🎢' },
  { name: 'Gaming Zone', emoji: '🎮' },
  { name: 'Theme Park', emoji: '🎬' },
  { name: 'Adventure Sports', emoji: '🧗' },
  { name: 'Sports Zone', emoji: '⚽' },
  { name: 'Water Park', emoji: '🌊' },
  { name: 'Creative Arts', emoji: '🎨' },
]
 
const SORT_OPTIONS = [
  { id: 'popular', label: 'Popular', icon: '🔥' },
  { id: 'price_low', label: 'Price: Low to High', icon: '💰' },
  { id: 'price_high', label: 'Price: High to Low', icon: '💎' },
  { id: 'rating', label: 'Top Rated', icon: '⭐' },
]
 
const COLLECTIONS = [
  { id: 'birthday', label: 'Best for Birthdays', emoji: '🎂', color: '#db2777' },
  { id: 'date-night', label: 'Date Night Ideas', emoji: '💑', color: '#e11d48' },
  { id: 'family', label: 'Family Fun', emoji: '👨‍👩‍👧‍👦', color: '#2563eb' },
  { id: 'thrill', label: 'Adrenaline Rush', emoji: '⚡', color: '#ea580c' },
  { id: 'corporate', label: 'Team Outings', emoji: '🏢', color: '#0891b2' },
  { id: 'fitness', label: 'Active & Fit', emoji: '💪', color: '#16a34a' },
]
 
const F_HEAD = "'Poppins', sans-serif"
const F_BODY = "'Plus Jakarta Sans', sans-serif"
const WISHLIST_KEY = 'playhop_wishlist'
 
function ZoneCard({ zone, onClick, isWishlisted, onToggleWishlist }) {
  const [hovered, setHovered] = useState(false)
  return (
    <div onClick={onClick}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        background: 'white', borderRadius: '24px', overflow: 'hidden',
        boxShadow: hovered ? '0 16px 40px rgba(37,99,235,0.18)' : '0 6px 24px rgba(37,99,235,0.10)',
        marginBottom: '1.25rem', cursor: 'pointer',
        border: '1px solid rgba(37,99,235,0.06)',
        transform: hovered ? 'translateY(-4px)' : 'translateY(0)',
        transition: 'all 0.3s cubic-bezier(.2,.8,.2,1)'
      }}>
      <div style={{ position: 'relative', height: '200px', overflow: 'hidden' }}>
        <img src={zone.images[0]} alt={zone.name}
          style={{ width: '100%', height: '100%', objectFit: 'cover', transform: hovered ? 'scale(1.06)' : 'scale(1)', transition: 'transform 0.5s ease' }}
          onError={e => e.target.style.display = 'none'} />
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(15,23,42,0.75) 0%, rgba(15,23,42,0.05) 55%, transparent 100%)' }} />
        <div style={{ position: 'absolute', top: '12px', left: '12px' }}>
          <span style={{ background: zone.color, color: 'white', padding: '5px 14px', borderRadius: '50px', fontSize: '0.72rem', fontWeight: 700, fontFamily: F_HEAD, boxShadow: `0 4px 12px ${zone.color}66`, letterSpacing: '0.3px' }}>
            {zone.emoji} {zone.category}
          </span>
        </div>
        <button onClick={(e) => { e.stopPropagation(); onToggleWishlist(zone.id) }}
          style={{ position: 'absolute', top: '12px', right: '12px', width: '36px', height: '36px', borderRadius: '12px', background: 'rgba(255,255,255,0.95)', backdropFilter: 'blur(8px)', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 4px 12px rgba(0,0,0,0.1)', fontSize: '1.1rem' }}>
          {isWishlisted ? '❤️' : '🤍'}
        </button>
        <div style={{ position: 'absolute', bottom: '54px', right: '12px', background: 'rgba(255,255,255,0.95)', backdropFilter: 'blur(8px)', borderRadius: '12px', padding: '5px 10px', display: 'flex', alignItems: 'center', gap: '4px', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}>
          <span style={{ color: '#fbbf24', fontSize: '0.85rem' }}>★</span>
          <span style={{ fontFamily: F_HEAD, fontWeight: 700, fontSize: '0.85rem', color: '#1e293b' }}>{zone.rating}</span>
        </div>
        <div style={{ position: 'absolute', bottom: '14px', left: '16px', right: '16px' }}>
          <p style={{ fontFamily: F_HEAD, fontWeight: 800, color: 'white', fontSize: '1.35rem', margin: '0 0 4px', letterSpacing: '-0.3px', textShadow: '0 2px 12px rgba(0,0,0,0.6)' }}>{zone.name}</p>
          <p style={{ color: 'rgba(255,255,255,0.9)', fontSize: '0.8rem', margin: 0, fontFamily: F_BODY, fontWeight: 500 }}>📍 {zone.location.area} · {(zone.review_count/1000).toFixed(1)}k reviews</p>
        </div>
      </div>
      <div style={{ padding: '1.1rem 1.2rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ display: 'flex', gap: '0.45rem', flexWrap: 'wrap', flex: 1, marginRight: '0.5rem' }}>
            {zone.tags.slice(0, 3).map(t => (
              <span key={t} style={{ background: `${zone.color}14`, color: zone.color, padding: '4px 12px', borderRadius: '50px', fontSize: '0.74rem', fontWeight: 700, fontFamily: F_HEAD, letterSpacing: '0.2px' }}>{t}</span>
            ))}
          </div>
          <div style={{ textAlign: 'right', flexShrink: 0 }}>
            <p style={{ fontFamily: F_HEAD, fontWeight: 800, color: zone.color, fontSize: '1.3rem', margin: 0, letterSpacing: '-0.5px' }}>₹{zone.pricing.adult}</p>
            <p style={{ color: '#94a3b8', fontSize: '0.7rem', margin: 0, fontFamily: F_BODY }}>per person</p>
          </div>
        </div>
      </div>
    </div>
  )
}
 
export default function HomePage() {
  const router = useRouter()
  const supabase = createClient()
  const [user, setUser] = useState(null)
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('All')
  const [loading, setLoading] = useState(true)
  const [sortBy, setSortBy] = useState('popular')
  const [showSort, setShowSort] = useState(false)
  const [wishlist, setWishlist] = useState([])
  const [showWishlistOnly, setShowWishlistOnly] = useState(false)
  const [weather, setWeather] = useState(null) // 'rainy' | 'sunny' | null
  const [activeCollection, setActiveCollection] = useState(null)
 
  useEffect(() => {
    supabase.auth.getUser().then(({ data: { user } }) => {
      if (!user) router.push('/login')
      else { setUser(user); setLoading(false) }
    })
    try {
      const saved = sessionStorage.getItem(WISHLIST_KEY)
      if (saved) setWishlist(JSON.parse(saved))
    } catch (e) {}
 
    // Fetch live weather for Bangalore (Open-Meteo, no API key needed)
    fetch('https://api.open-meteo.com/v1/forecast?latitude=12.9716&longitude=77.5946&current=weather_code,precipitation')
      .then(res => res.json())
      .then(data => {
        const code = data?.current?.weather_code
        const precip = data?.current?.precipitation || 0
        // Weather codes 51-99 = rain/drizzle/storm in Open-Meteo
        if (precip > 0 || (code >= 51 && code <= 99)) setWeather('rainy')
        else setWeather('sunny')
      })
      .catch(() => setWeather(null))
  }, [])
 
  const toggleWishlist = (zoneId) => {
    setWishlist(prev => {
      const updated = prev.includes(zoneId) ? prev.filter(id => id !== zoneId) : [...prev, zoneId]
      try { sessionStorage.setItem(WISHLIST_KEY, JSON.stringify(updated)) } catch (e) {}
      return updated
    })
  }
 
  const trending = [...zones].sort((a, b) => b.review_count - a.review_count).slice(0, 4)
 
  // Weather-based picks
  const weatherTag = weather === 'rainy' ? 'rainy-day' : weather === 'sunny' ? 'sunny-day' : null
  const weatherPicks = weatherTag ? zones.filter(z => z.collections?.includes(weatherTag)).slice(0, 5) : []
 
  let filtered = zones.filter(z => {
    const matchCat = category === 'All' || z.category === category
    const q = search.toLowerCase()
    const matchSearch = !q || z.name.toLowerCase().includes(q) || z.location.area.toLowerCase().includes(q) || z.tags.some(t => t.toLowerCase().includes(q))
    const matchWishlist = !showWishlistOnly || wishlist.includes(z.id)
    const matchCollection = !activeCollection || z.collections?.includes(activeCollection)
    return matchCat && matchSearch && matchWishlist && matchCollection
  })
 
  filtered = [...filtered].sort((a, b) => {
    if (sortBy === 'price_low') return a.pricing.adult - b.pricing.adult
    if (sortBy === 'price_high') return b.pricing.adult - a.pricing.adult
    if (sortBy === 'rating') return b.rating - a.rating
    return b.review_count - a.review_count
  })
 
  const userName = user?.user_metadata?.full_name?.split(' ')[0] || user?.email?.split('@')[0] || 'Explorer'
  const currentSort = SORT_OPTIONS.find(s => s.id === sortBy)
  const activeCollectionData = COLLECTIONS.find(c => c.id === activeCollection)
 
  if (loading) return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', background: 'linear-gradient(135deg, #2563eb, #db2777)' }}>
      <link href="https://fonts.googleapis.com/css2?family=Poppins:wght@600;700;800;900&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap" rel="stylesheet" />
      <div style={{ fontSize: '4rem', marginBottom: '1rem' }}>🎯</div>
      <p style={{ fontFamily: F_HEAD, fontWeight: 900, color: 'white', fontSize: '2.2rem', margin: 0, letterSpacing: '-1px' }}>PlayHop</p>
      <p style={{ color: 'rgba(255,255,255,0.7)', fontFamily: F_BODY, marginTop: '0.5rem' }}>Loading your adventures...</p>
    </div>
  )
 
  return (
    <div style={{ minHeight: '100vh', background: '#f8f7ff', fontFamily: F_BODY, paddingBottom: '90px' }}>
      <link href="https://fonts.googleapis.com/css2?family=Poppins:wght@600;700;800;900&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap" rel="stylesheet" />
 
      {/* Header */}
      <div style={{ background: 'linear-gradient(135deg, #2563eb 0%, #7c3aed 50%, #db2777 100%)', padding: '1.5rem 1.25rem 1.75rem', borderRadius: '0 0 32px 32px', boxShadow: '0 10px 40px rgba(37,99,235,0.25)' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1.1rem' }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '5px' }}>
              <span style={{ fontSize: '1rem' }}>📍</span>
              <span style={{ color: 'rgba(255,255,255,0.85)', fontSize: '0.8rem', fontWeight: 500, fontFamily: F_BODY }}>Bengaluru, Karnataka</span>
              {weather && (
                <span style={{ background: 'rgba(255,255,255,0.2)', color: 'white', padding: '2px 8px', borderRadius: '50px', fontSize: '0.68rem', fontWeight: 700, marginLeft: '4px' }}>
                  {weather === 'rainy' ? '🌧️ Rainy' : '☀️ Sunny'}
                </span>
              )}
            </div>
            <p style={{ fontFamily: F_HEAD, fontWeight: 800, fontSize: '1.7rem', color: 'white', margin: 0, letterSpacing: '-0.5px' }}>Hey {userName}! 👋</p>
            <p style={{ color: 'rgba(255,255,255,0.8)', fontSize: '0.85rem', margin: '3px 0 0', fontFamily: F_BODY }}>Find your next play adventure</p>
          </div>
          <div style={{ display: 'flex', gap: '0.5rem' }}>
            <button onClick={() => setShowWishlistOnly(!showWishlistOnly)}
              style={{ width: '46px', height: '46px', borderRadius: '15px', background: showWishlistOnly ? 'white' : 'rgba(255,255,255,0.18)', border: '2px solid rgba(255,255,255,0.35)', color: showWishlistOnly ? '#db2777' : 'white', fontSize: '1.2rem', cursor: 'pointer', flexShrink: 0, backdropFilter: 'blur(10px)', position: 'relative' }}>
              {showWishlistOnly ? '❤️' : '🤍'}
              {wishlist.length > 0 && (
                <span style={{ position: 'absolute', top: '-4px', right: '-4px', background: '#fbbf24', color: '#1e293b', borderRadius: '50%', width: '18px', height: '18px', fontSize: '0.65rem', fontWeight: 800, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: F_HEAD }}>{wishlist.length}</span>
              )}
            </button>
            <button onClick={() => router.push('/profile')}
              style={{ width: '46px', height: '46px', borderRadius: '15px', background: 'rgba(255,255,255,0.18)', border: '2px solid rgba(255,255,255,0.35)', color: 'white', fontFamily: F_HEAD, fontWeight: 800, fontSize: '1.2rem', cursor: 'pointer', flexShrink: 0, backdropFilter: 'blur(10px)' }}>
              {userName[0]?.toUpperCase()}
            </button>
          </div>
        </div>
 
        <div style={{ display: 'flex', alignItems: 'center', background: 'white', borderRadius: '16px', padding: '0.8rem 1.1rem', gap: '0.6rem', boxShadow: '0 8px 24px rgba(0,0,0,0.15)' }}>
          <span style={{ color: '#94a3b8', fontSize: '1.05rem' }}>🔍</span>
          <input value={search} onChange={e => setSearch(e.target.value)}
            placeholder="Search zones, areas, activities..."
            style={{ border: 'none', outline: 'none', width: '100%', fontFamily: F_BODY, fontSize: '0.9rem', color: '#1e293b', background: 'transparent', fontWeight: 500 }} />
          {search && <button onClick={() => setSearch('')} style={{ background: '#f1f5f9', border: 'none', borderRadius: '50%', width: '24px', height: '24px', cursor: 'pointer', color: '#64748b', fontSize: '0.7rem', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>✕</button>}
        </div>
      </div>
 
      {/* Active filter banners */}
      {showWishlistOnly && (
        <div style={{ padding: '1rem 1.25rem 0' }}>
          <div style={{ background: 'linear-gradient(135deg, #db2777, #be185d)', borderRadius: '16px', padding: '0.85rem 1.2rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <p style={{ color: 'white', fontFamily: F_HEAD, fontWeight: 700, fontSize: '0.9rem', margin: 0 }}>❤️ Showing {wishlist.length} saved zone{wishlist.length !== 1 ? 's' : ''}</p>
            <button onClick={() => setShowWishlistOnly(false)} style={{ background: 'rgba(255,255,255,0.2)', border: 'none', color: 'white', borderRadius: '50px', padding: '4px 12px', fontSize: '0.75rem', fontWeight: 700, cursor: 'pointer', fontFamily: F_HEAD }}>Clear ✕</button>
          </div>
        </div>
      )}
      {activeCollection && (
        <div style={{ padding: '1rem 1.25rem 0' }}>
          <div style={{ background: `linear-gradient(135deg, ${activeCollectionData.color}, ${activeCollectionData.color}cc)`, borderRadius: '16px', padding: '0.85rem 1.2rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <p style={{ color: 'white', fontFamily: F_HEAD, fontWeight: 700, fontSize: '0.9rem', margin: 0 }}>{activeCollectionData.emoji} {activeCollectionData.label}</p>
            <button onClick={() => setActiveCollection(null)} style={{ background: 'rgba(255,255,255,0.2)', border: 'none', color: 'white', borderRadius: '50px', padding: '4px 12px', fontSize: '0.75rem', fontWeight: 700, cursor: 'pointer', fontFamily: F_HEAD }}>Clear ✕</button>
          </div>
        </div>
      )}
 
      {/* Weather Picks */}
      {!search && !showWishlistOnly && !activeCollection && weather && weatherPicks.length > 0 && (
        <div style={{ padding: '1.25rem 1.25rem 0' }}>
          <div style={{ background: weather === 'rainy' ? 'linear-gradient(135deg, #475569, #1e293b)' : 'linear-gradient(135deg, #f59e0b, #ea580c)', borderRadius: '20px', padding: '1.1rem 1.25rem', marginBottom: '0.85rem' }}>
            <p style={{ fontFamily: F_HEAD, fontWeight: 800, color: 'white', fontSize: '1rem', margin: '0 0 2px' }}>
              {weather === 'rainy' ? "🌧️ It's rainy in Bangalore!" : "☀️ It's sunny in Bangalore!"}
            </p>
            <p style={{ color: 'rgba(255,255,255,0.85)', fontSize: '0.8rem', margin: 0, fontFamily: F_BODY }}>
              {weather === 'rainy' ? "Here's our indoor picks for today" : "Perfect day for outdoor adventures"}
            </p>
          </div>
          <div style={{ display: 'flex', gap: '0.85rem', overflowX: 'auto', paddingBottom: '0.5rem' }}>
            {weatherPicks.map(zone => (
              <div key={zone.id} onClick={() => router.push(`/zone/${zone.slug}`)}
                style={{ minWidth: '155px', background: 'white', borderRadius: '20px', overflow: 'hidden', boxShadow: '0 6px 20px rgba(0,0,0,0.08)', cursor: 'pointer', border: `2px solid ${zone.color}1a`, flexShrink: 0 }}>
                <div style={{ height: '95px', position: 'relative', overflow: 'hidden' }}>
                  <img src={zone.images[0]} alt={zone.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} onError={e => e.target.style.display = 'none'} />
                  <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(0,0,0,0.5), transparent)' }} />
                  <span style={{ position: 'absolute', bottom: '8px', left: '10px', fontSize: '1.3rem' }}>{zone.emoji}</span>
                </div>
                <div style={{ padding: '0.7rem 0.85rem' }}>
                  <p style={{ fontFamily: F_HEAD, fontWeight: 700, color: '#1e293b', fontSize: '0.82rem', margin: '0 0 4px', lineHeight: 1.3 }}>{zone.name}</p>
                  <p style={{ fontFamily: F_HEAD, fontWeight: 800, color: zone.color, fontSize: '0.95rem', margin: 0, letterSpacing: '-0.3px' }}>₹{zone.pricing.adult}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
 
      {/* Curated Collections */}
      {!search && !showWishlistOnly && !activeCollection && (
        <div style={{ marginTop: '1.25rem' }}>
          <div style={{ padding: '0 1.25rem', marginBottom: '0.85rem' }}>
            <p style={{ fontFamily: F_HEAD, fontWeight: 800, color: '#1e293b', fontSize: '1.1rem', margin: 0, letterSpacing: '-0.3px' }}>🎁 Curated For You</p>
          </div>
          <div style={{ display: 'flex', gap: '0.7rem', overflowX: 'auto', padding: '0 1.25rem 0.5rem' }}>
            {COLLECTIONS.map(col => {
              const count = zones.filter(z => z.collections?.includes(col.id)).length
              return (
                <button key={col.id} onClick={() => setActiveCollection(col.id)}
                  style={{ minWidth: '130px', background: `linear-gradient(135deg, ${col.color}, ${col.color}cc)`, borderRadius: '18px', padding: '1rem', border: 'none', cursor: 'pointer', textAlign: 'left', flexShrink: 0, boxShadow: `0 6px 16px ${col.color}44` }}>
                  <p style={{ fontSize: '1.6rem', margin: '0 0 8px' }}>{col.emoji}</p>
                  <p style={{ fontFamily: F_HEAD, fontWeight: 800, color: 'white', fontSize: '0.85rem', margin: '0 0 2px', lineHeight: 1.2 }}>{col.label}</p>
                  <p style={{ color: 'rgba(255,255,255,0.75)', fontSize: '0.7rem', margin: 0 }}>{count} zones</p>
                </button>
              )
            })}
          </div>
        </div>
      )}
 
      {/* Promo Banner */}
      {!search && !showWishlistOnly && !activeCollection && (
        <div style={{ padding: '1.5rem 1.25rem 0' }}>
          <div style={{ background: 'linear-gradient(135deg, #1e1b4b, #831843)', borderRadius: '24px', padding: '1.5rem 1.6rem', position: 'relative', overflow: 'hidden', boxShadow: '0 12px 32px rgba(124,58,237,0.25)' }}>
            <div style={{ position: 'absolute', right: '-15px', top: '50%', transform: 'translateY(-50%)', fontSize: '6rem', opacity: 0.1 }}>🎉</div>
            <p style={{ color: 'rgba(255,255,255,0.65)', fontSize: '0.7rem', fontWeight: 700, letterSpacing: '3px', textTransform: 'uppercase', margin: '0 0 6px', fontFamily: F_HEAD }}>Limited Time</p>
            <p style={{ fontFamily: F_HEAD, fontWeight: 800, fontSize: '1.5rem', color: 'white', margin: '0 0 4px', letterSpacing: '-0.5px' }}>Weekend Special 🎊</p>
            <p style={{ color: 'rgba(255,255,255,0.8)', fontSize: '0.85rem', margin: '0 0 1rem', fontFamily: F_BODY }}>Up to 30% off on Snow & Adventure zones</p>
            <span style={{ background: 'rgba(255,255,255,0.15)', color: 'white', padding: '6px 16px', borderRadius: '50px', fontSize: '0.78rem', fontWeight: 700, border: '1px solid rgba(255,255,255,0.25)', fontFamily: F_HEAD, letterSpacing: '1px' }}>CODE: PLAY30</span>
          </div>
        </div>
      )}
 
      {/* Stats strip */}
      {!search && !showWishlistOnly && !activeCollection && (
        <div style={{ display: 'flex', gap: '0.8rem', padding: '1.25rem 1.25rem 0', overflowX: 'auto' }}>
          {[['24', 'Play Zones', '🗺️', '#2563eb'], ['₹0', 'Booking Fee', '✨', '#db2777'], ['5min', 'Quick Book', '⚡', '#7c3aed'], ['4.4★', 'Avg Rating', '⭐', '#f59e0b']].map(([val, label, icon, color]) => (
            <div key={label} style={{ background: 'white', borderRadius: '18px', padding: '0.9rem 1.1rem', flexShrink: 0, boxShadow: '0 4px 16px rgba(0,0,0,0.06)', textAlign: 'center', minWidth: '88px', border: `1.5px solid ${color}1a` }}>
              <p style={{ fontSize: '1.2rem', margin: '0 0 4px' }}>{icon}</p>
              <p style={{ fontFamily: F_HEAD, fontWeight: 800, color: color, fontSize: '1.05rem', margin: '0 0 1px', letterSpacing: '-0.3px' }}>{val}</p>
              <p style={{ color: '#94a3b8', fontSize: '0.66rem', margin: 0, fontFamily: F_BODY, fontWeight: 500 }}>{label}</p>
            </div>
          ))}
        </div>
      )}
 
      {/* Trending Section */}
      {!search && !showWishlistOnly && !activeCollection && category === 'All' && (
        <div style={{ marginTop: '1.5rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '0 1.25rem', marginBottom: '0.85rem' }}>
            <p style={{ fontFamily: F_HEAD, fontWeight: 800, color: '#1e293b', fontSize: '1.1rem', margin: 0, letterSpacing: '-0.3px' }}>🔥 Trending This Week</p>
          </div>
          <div style={{ display: 'flex', gap: '0.85rem', overflowX: 'auto', padding: '0 1.25rem 0.5rem' }}>
            {trending.map((zone, idx) => (
              <div key={zone.id} onClick={() => router.push(`/zone/${zone.slug}`)}
                style={{ minWidth: '170px', background: 'white', borderRadius: '20px', overflow: 'hidden', boxShadow: '0 6px 20px rgba(0,0,0,0.08)', cursor: 'pointer', border: `2px solid ${zone.color}1a`, flexShrink: 0, position: 'relative' }}>
                <div style={{ position: 'absolute', top: '8px', left: '8px', zIndex: 2, background: 'linear-gradient(135deg, #f59e0b, #ef4444)', color: 'white', width: '26px', height: '26px', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: F_HEAD, fontWeight: 800, fontSize: '0.85rem', boxShadow: '0 2px 8px rgba(239,68,68,0.4)' }}>
                  #{idx + 1}
                </div>
                <div style={{ height: '100px', position: 'relative', overflow: 'hidden' }}>
                  <img src={zone.images[0]} alt={zone.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} onError={e => e.target.style.display = 'none'} />
                  <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(0,0,0,0.55), transparent)' }} />
                  <span style={{ position: 'absolute', bottom: '8px', right: '10px', background: 'rgba(255,255,255,0.9)', borderRadius: '8px', padding: '2px 8px', fontSize: '0.7rem', fontFamily: F_HEAD, fontWeight: 800, color: '#1e293b' }}>★ {zone.rating}</span>
                </div>
                <div style={{ padding: '0.7rem 0.85rem' }}>
                  <p style={{ fontFamily: F_HEAD, fontWeight: 700, color: '#1e293b', fontSize: '0.84rem', margin: '0 0 4px', lineHeight: 1.3 }}>{zone.name}</p>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <p style={{ fontFamily: F_HEAD, fontWeight: 800, color: zone.color, fontSize: '0.95rem', margin: 0, letterSpacing: '-0.3px' }}>₹{zone.pricing.adult}</p>
                    <p style={{ color: '#94a3b8', fontSize: '0.68rem', margin: 0 }}>{(zone.review_count/1000).toFixed(1)}k 🔥</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
 
      {/* Categories */}
      <div style={{ padding: '1.5rem 1.25rem 0' }}>
        <div style={{ display: 'flex', gap: '0.55rem', overflowX: 'auto', paddingBottom: '0.25rem' }}>
          {CATEGORIES.map(({ name, emoji }) => {
            const isActive = category === name
            return (
              <button key={name} onClick={() => setCategory(name)}
                style={{ whiteSpace: 'nowrap', display: 'flex', alignItems: 'center', gap: '6px', padding: '0.6rem 1.1rem', borderRadius: '50px', border: `2px solid ${isActive ? '#2563eb' : '#e2e8f0'}`, background: isActive ? 'linear-gradient(135deg, #2563eb, #7c3aed)' : 'white', color: isActive ? 'white' : '#64748b', fontFamily: F_HEAD, fontWeight: 600, fontSize: '0.82rem', cursor: 'pointer', boxShadow: isActive ? '0 6px 16px rgba(37,99,235,0.35)' : '0 2px 8px rgba(0,0,0,0.03)', transition: 'all 0.25s' }}>
                <span style={{ fontSize: '1rem' }}>{emoji}</span><span>{name}</span>
              </button>
            )
          })}
        </div>
      </div>
 
      {/* All Zones with Sort */}
      <div style={{ padding: '1.5rem 1.25rem 0' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
          <p style={{ fontFamily: F_HEAD, fontWeight: 800, color: '#1e293b', fontSize: '1.1rem', margin: 0, letterSpacing: '-0.3px' }}>
            {showWishlistOnly ? '❤️ Saved Zones' : activeCollection ? `${activeCollectionData.emoji} ${activeCollectionData.label}` : search ? `Results for "${search}"` : category === 'All' ? '🎯 All Zones' : `${category}`}
          </p>
          <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
            <span style={{ background: '#eef2ff', color: '#4f46e5', padding: '4px 12px', borderRadius: '50px', fontSize: '0.76rem', fontWeight: 700, fontFamily: F_HEAD }}>{filtered.length} found</span>
            <div style={{ position: 'relative' }}>
              <button onClick={() => setShowSort(!showSort)}
                style={{ display: 'flex', alignItems: 'center', gap: '4px', background: 'white', border: '1.5px solid #e2e8f0', borderRadius: '50px', padding: '5px 12px', fontSize: '0.76rem', fontWeight: 700, fontFamily: F_HEAD, color: '#475569', cursor: 'pointer', boxShadow: '0 2px 8px rgba(0,0,0,0.04)' }}>
                {currentSort.icon}<span style={{ fontSize: '0.6rem' }}>▼</span>
              </button>
              {showSort && (
                <div style={{ position: 'absolute', top: '100%', right: 0, marginTop: '6px', background: 'white', borderRadius: '14px', boxShadow: '0 8px 28px rgba(0,0,0,0.15)', padding: '0.4rem', zIndex: 50, minWidth: '180px' }}>
                  {SORT_OPTIONS.map(opt => (
                    <button key={opt.id} onClick={() => { setSortBy(opt.id); setShowSort(false) }}
                      style={{ display: 'flex', alignItems: 'center', gap: '8px', width: '100%', padding: '0.55rem 0.75rem', background: sortBy === opt.id ? '#eef2ff' : 'transparent', border: 'none', borderRadius: '10px', cursor: 'pointer', fontFamily: F_BODY, fontSize: '0.82rem', fontWeight: 600, color: sortBy === opt.id ? '#4f46e5' : '#475569', textAlign: 'left' }}>
                      <span>{opt.icon}</span>{opt.label}
                      {sortBy === opt.id && <span style={{ marginLeft: 'auto' }}>✓</span>}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
 
        {filtered.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '3rem 0' }}>
            <p style={{ fontSize: '3.5rem', marginBottom: '0.75rem' }}>{showWishlistOnly ? '💔' : '🔍'}</p>
            <p style={{ fontFamily: F_HEAD, fontWeight: 700, color: '#1e293b', margin: '0 0 0.4rem' }}>{showWishlistOnly ? 'No saved zones yet' : 'No zones found'}</p>
            <p style={{ color: '#94a3b8', fontSize: '0.85rem' }}>{showWishlistOnly ? 'Tap the heart icon on any zone to save it' : 'Try a different search or category'}</p>
          </div>
        ) : (
          filtered.map(zone => (
            <ZoneCard key={zone.id} zone={zone} onClick={() => router.push(`/zone/${zone.slug}`)}
              isWishlisted={wishlist.includes(zone.id)} onToggleWishlist={toggleWishlist} />
          ))
        )}
      </div>
 
      {/* Bottom Nav */}
      <div style={{ position: 'fixed', bottom: 0, left: 0, right: 0, background: 'white', borderTop: '1px solid #e2e8f0', display: 'flex', justifyContent: 'space-around', padding: '0.7rem 0 0.9rem', boxShadow: '0 -8px 24px rgba(0,0,0,0.08)', zIndex: 100 }}>
        {[['🏠', 'Home', '/home'], ['🎫', 'Bookings', '/bookings'], ['👤', 'Profile', '/profile']].map(([icon, label, path]) => {
          const isActive = path === '/home'
          return (
            <button key={path} onClick={() => router.push(path)}
              style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '3px', background: 'none', border: 'none', cursor: 'pointer', color: isActive ? '#2563eb' : '#94a3b8', fontFamily: F_BODY, fontSize: '0.7rem', fontWeight: 600, padding: '0 1.2rem' }}>
              <span style={{ fontSize: '1.4rem' }}>{icon}</span>
              {label}
              {isActive && <div style={{ width: '5px', height: '5px', borderRadius: '3px', background: '#2563eb' }} />}
            </button>
          )
        })}
      </div>
    </div>
  )
}