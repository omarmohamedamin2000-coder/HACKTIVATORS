import { useEffect, useState } from 'react'
import { EVENTS, type CommunityEvent, type EventStatus } from '../content/events'

type SupabaseEventRow = {
  slug: string
  title_en: string
  title_ar: string
  summary_en: string
  summary_ar: string
  date: string | null
  time_en: string | null
  time_ar: string | null
  location_en: string
  location_ar: string
  category_en: string
  category_ar: string
  status: EventStatus
  registration_url: string | null
  image: string | null
  featured: boolean
}

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL?.replace(/\/$/, '')
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY

function mapRow(row: SupabaseEventRow): CommunityEvent {
  return {
    slug: row.slug,
    title: { en: row.title_en, ar: row.title_ar },
    summary: { en: row.summary_en, ar: row.summary_ar },
    date: row.date || undefined,
    time: row.time_en || row.time_ar ? { en: row.time_en || '', ar: row.time_ar || '' } : undefined,
    location: { en: row.location_en, ar: row.location_ar },
    category: { en: row.category_en, ar: row.category_ar },
    status: row.status,
    registrationUrl: row.registration_url || undefined,
    image: row.image || undefined,
    featured: row.featured,
  }
}

async function fetchPublishedEvents(): Promise<CommunityEvent[] | null> {
  if (!supabaseUrl || !supabaseAnonKey) return null
  const response = await fetch(`${supabaseUrl}/rest/v1/events?select=*&published=eq.true&order=date.asc.nullslast,created_at.desc`, {
    headers: { apikey: supabaseAnonKey, Authorization: `Bearer ${supabaseAnonKey}` },
  })
  if (!response.ok) throw new Error(`Events API returned ${response.status}`)
  const rows = await response.json() as SupabaseEventRow[]
  return rows.map(mapRow)
}

/** Uses published Supabase events when configured; otherwise keeps the editable local content. */
export function useCommunityEvents() {
  const [events, setEvents] = useState<CommunityEvent[]>(EVENTS)
  const [source, setSource] = useState<'local' | 'supabase'>('local')

  useEffect(() => {
    let active = true
    fetchPublishedEvents()
      .then((remoteEvents) => {
        if (!active || !remoteEvents) return
        setEvents(remoteEvents)
        setSource('supabase')
      })
      .catch((error: unknown) => {
        if (import.meta.env.DEV) console.warn('HACKTIVATORS events fallback:', error)
      })
    return () => { active = false }
  }, [])

  return { events, source }
}
