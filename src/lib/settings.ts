import { createClient } from './supabase/server'
import type { SiteSettings } from './types'

let cached: { data: SiteSettings; ts: number } | null = null
const TTL = 60_000 // 1 dakika cache

export async function getSettings(): Promise<SiteSettings> {
  // Basit in-memory cache (her request DB'ye gitmesin)
  if (cached && Date.now() - cached.ts < TTL) {
    return cached.data
  }

  const supabase = createClient()
  const { data, error } = await supabase.from('site_settings').select('key, value')

  if (error || !data) {
    return {}
  }

  const settings: SiteSettings = {}
  data.forEach((row) => {
    settings[row.key] = row.value || ''
  })

  cached = { data: settings, ts: Date.now() }
  return settings
}

export async function getPageSeo(pageKey: string) {
  const supabase = createClient()
  const { data } = await supabase
    .from('page_seo')
    .select('*')
    .eq('page_key', pageKey)
    .single()
  return data
}
