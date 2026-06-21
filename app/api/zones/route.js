import { NextResponse } from 'next/server'
import zones from '@/data/bangalore-zones.json'

export async function GET(request) {
  const { searchParams } = new URL(request.url)
  const category = searchParams.get('category')
  const search = searchParams.get('search')
  const featured = searchParams.get('featured')
  const slug = searchParams.get('slug')

  let result = zones.filter(z => z.is_active)

  if (slug) return NextResponse.json(result.find(z => z.slug === slug) || null)
  if (category && category !== 'All') result = result.filter(z => z.category === category)
  if (featured === 'true') result = result.filter(z => z.is_featured)
  if (search) {
    const q = search.toLowerCase()
    result = result.filter(z =>
      z.name.toLowerCase().includes(q) ||
      z.location.area.toLowerCase().includes(q) ||
      z.tags.some(t => t.toLowerCase().includes(q))
    )
  }

  return NextResponse.json({ zones: result, total: result.length })
}
