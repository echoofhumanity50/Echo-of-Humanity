'use client';

import { useEffect } from 'react';

export function ArchiveRedirect() {
  useEffect(() => {
    const redirect = () => {
      const destination = window.location.hash === '#music' ? '/music' : window.location.hash === '#conversations' ? '/conversations' : null;
      if (destination) window.location.replace(destination + window.location.search);
    };
    redirect();
    window.addEventListener('hashchange', redirect);
    return () => window.removeEventListener('hashchange', redirect);
  }, []);
  return null;
}
