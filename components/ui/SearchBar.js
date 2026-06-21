export default function SearchBar({ value, onChange, placeholder }) {
  return (
    <div className="flex items-center gap-3 bg-white border-2 border-gray-100 rounded-2xl px-4 py-3 focus-within:border-orange-400 transition-colors shadow-sm">
      <span className="text-gray-400 text-lg">🔍</span>
      <input
        value={value}
        onChange={e => onChange(e.target.value)}
        placeholder={placeholder}
        className="bg-transparent border-none outline-none text-gray-700 font-jakarta text-sm w-full placeholder-gray-400"
      />
      {value && (
        <button onClick={() => onChange('')}
          className="w-6 h-6 rounded-full bg-gray-100 flex items-center justify-center text-gray-400 hover:bg-gray-200 text-xs transition-colors">
          ✕
        </button>
      )}
    </div>
  )
}
