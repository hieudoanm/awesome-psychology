'use client';

import { useEffect } from 'react';
import type { FC } from 'react';

const BASE = process.env.NODE_ENV === 'production' ? '/awesome-psychology' : '';

// Registers the cache-busting service worker. Production only — a SW in dev
// would serve stale modules and fight the dev server. `updateViaCache:
// 'none'` makes the browser bypass HTTP cache when checking for sw.js updates.
const ServiceWorkerRegister: FC = () => {
  useEffect(() => {
    if (process.env.NODE_ENV !== 'production') return;
    if (!('serviceWorker' in navigator)) return;
    navigator.serviceWorker.register(`${BASE}/sw.js`, {
      scope: `${BASE}/`,
      updateViaCache: 'none',
    });
  }, []);

  return null;
};

export default ServiceWorkerRegister;
