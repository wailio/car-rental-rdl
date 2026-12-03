'use client'

import { useState, useEffect } from 'react'
import {
  SiteConfig,
  DEFAULT_SITE_CONFIG,
  PUBLIC_SITE_CONFIG_STORAGE_URL,
  parseReviews,
  ReviewItem,
} from '@/lib/site-config'

export function useSiteConfig(): SiteConfig {
  const [config, setConfig] = useState<SiteConfig>(DEFAULT_SITE_CONFIG)

  useEffect(() => {
    let isMounted = true

    // 1. Instant local storage cache if available
    try {
      const cached = localStorage.getItem('rdl_site_config_v2')
      if (cached) {
        setConfig({ ...DEFAULT_SITE_CONFIG, ...JSON.parse(cached) })
      }
    } catch {}

    // 2. Fetch live config via API route (falls back cleanly to DEFAULT_SITE_CONFIG with HTTP 200)
    fetch(`/api/admin/site-config?t=${Date.now()}`)
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (isMounted && data) {
          const merged = { ...DEFAULT_SITE_CONFIG, ...data }
          setConfig(merged)
          try {
            localStorage.setItem('rdl_site_config_v2', JSON.stringify(merged))
            localStorage.removeItem('rdl_site_config_v1')
          } catch {}
        }
      })
      .catch(() => {})

    return () => {
      isMounted = false
    }
  }, [])

  return config
}

export type { SiteConfig, ReviewItem }
export { DEFAULT_SITE_CONFIG, PUBLIC_SITE_CONFIG_STORAGE_URL, parseReviews }
