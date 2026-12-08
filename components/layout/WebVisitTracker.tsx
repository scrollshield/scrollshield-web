'use client';

import { useEffect, useRef } from 'react';
import { resolveBackendBaseUrl } from '@/lib/backendUrl';

const VISITOR_ID_KEY = 'scrollshield_visitor_id';

function getOrCreateVisitorId(): string {
  let id = localStorage.getItem(VISITOR_ID_KEY);
  if (!id) {
    id =
      typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function'
        ? crypto.randomUUID()
        : `web_${Date.now()}_${Math.random().toString(36).slice(2, 10)}`;
    localStorage.setItem(VISITOR_ID_KEY, id);
  }
  return id;
}

/**
 * Tracks BOTH total website visits (every load/refresh) and unique daily visitors
 * (server-deduplicated per visitorId per calendar date).
 * Automatically uses local LAN IP backend during local dev and Render URL on Netlify/production.
 */
export function WebVisitTracker() {
  const firedRef = useRef(false);

  useEffect(() => {
    if (firedRef.current) return;
    firedRef.current = true;

    (async () => {
      try {
        const backendUrl = await resolveBackendBaseUrl();
        const today = new Date().toISOString().slice(0, 10);
        const visitorId = getOrCreateVisitorId();
        await fetch(`${backendUrl.replace(/\/+$/, '')}/api/analytics/visit`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ source: 'WEB', visitorId, date: today }),
        });
      } catch {
        // ignore storage/network errors
      }
    })();
  }, []);

  return null;
}
