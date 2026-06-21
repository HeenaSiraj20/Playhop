const CATEGORY_CONFIG = [
  { name: 'All', emoji: '🎯' },
  { name: 'Snow & Ice', emoji: '❄️' },
  { name: 'Amusement Park', emoji: '🎢' },
  { name: 'Gaming Zone', emoji: '🎮' },
  { name: 'Theme Park', emoji: '🎬' },
  { name: 'Adventure Sports', emoji: '🧗' },
  { name: 'Sports Zone', emoji: '⚽' },
  { name: 'Water Park', emoji: '🌊' },
]

export default function CategoryFilter({ active, onChange }) {
  return (
    <div className="px-5 mb-5">
      <div className="flex gap-2 overflow-x-auto scrollbar-hide pb-1">
        {CATEGORY_CONFIG.map(({ name, emoji }) => {
          const isActive = active === name
          return (
            <button key={name} onClick={() => onChange(name)}
              className="whitespace-nowrap flex items-center gap-1.5 px-4 py-2.5 rounded-2xl font-jakarta text-sm font-semibold border-2 transition-all active:scale-95"
              style={{
                background: isActive ? '#f97316' : 'white',
                borderColor: isActive ? '#f97316' : '#f3f4f6',
                color: isActive ? 'white' : '#6b7280',
                boxShadow: isActive ? '0 4px 12px rgba(249,115,22,0.3)' : 'none'
              }}>
              <span>{emoji}</span>
              <span>{name}</span>
            </button>
          )
        })}
      </div>
    </div>
  )
}
