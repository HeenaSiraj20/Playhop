'use client'
import { useState } from 'react'

export default function ZoneCard({ zone, delay = 0, onClick }) {
  const [imgError, setImgError] = useState(false)

  const stars = Array.from({ length: 5 }, (_, i) => i < Math.floor(zone.rating) ? '★' : '☆').join('')

  return (
    <div
      onClick={onClick}
      className="card cursor-pointer mb-4 hover:shadow-xl transition-all duration-300 active:scale-95"
      style={{
        animationDelay: `${delay}s`,
        animation: 'fadeUp 0.5s ease forwards',
        opacity: 0,
        borderTop: `4px solid ${zone.color}`
      }}
    >
      {/* Image */}
      <div className="relative h-44 overflow-hidden">
        {!imgError ? (
          <img
            src={zone.images[0]}
            alt={zone.name}
            className="w-full h-full object-cover"
            onError={() => setImgError(true)}
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-6xl"
            style={{ background: `${zone.color}22` }}>
            {zone.emoji}
          </div>
        )}
        {/* Gradient overlay */}
        <div className="absolute inset-0" style={{ background: 'linear-gradient(to top, rgba(0,0,0,0.4) 0%, transparent 60%)' }} />
        {/* Category badge */}
        <div className="absolute top-3 left-3">
          <span className="tag font-jakarta text-white text-xs" style={{ background: zone.color }}>
            {zone.emoji} {zone.category}
          </span>
        </div>
        {/* Rating badge */}
        <div className="absolute top-3 right-3 bg-white rounded-xl px-2 py-1 flex items-center gap-1">
          <span className="text-yellow-400 text-xs">★</span>
          <span className="font-nunito font-black text-xs text-gray-800">{zone.rating}</span>
        </div>
        {/* Zone name on image */}
        <div className="absolute bottom-3 left-3">
          <h3 className="font-nunito font-black text-white text-lg leading-tight drop-shadow-lg">{zone.name}</h3>
          <p className="text-white/80 text-xs font-jakarta">📍 {zone.location.area}</p>
        </div>
      </div>

      {/* Info */}
      <div className="p-4">
        <div className="flex items-center justify-between mb-3">
          <div className="flex gap-1.5 flex-wrap">
            {zone.tags.slice(0, 3).map(t => (
              <span key={t} className="tag font-jakarta" style={{ background: `${zone.color}18`, color: zone.color }}>
                {t}
              </span>
            ))}
          </div>
          <div className="text-right">
            <p className="font-nunito font-black text-lg" style={{ color: zone.color }}>₹{zone.pricing.adult}</p>
            <p className="text-gray-400 text-xs font-jakarta">/ person</p>
          </div>
        </div>

        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3 text-gray-500 text-xs font-jakarta">
            <span>⏰ {zone.timings.open}–{zone.timings.close}</span>
            <span>👥 {zone.capacity_per_slot} capacity</span>
          </div>
          <div className="text-yellow-400 text-xs tracking-tight">{stars}</div>
        </div>
      </div>
    </div>
  )
}
