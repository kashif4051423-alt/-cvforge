import { useEffect } from 'react';

const BASE = 'kashCVBuilder';

/**
 * Sets the browser tab title.
 * usePageTitle('Templates') → "Templates | kashCVBuilder"
 * usePageTitle()            → "kashCVBuilder - Resume Builder"
 */
export default function usePageTitle(page) {
  useEffect(() => {
    document.title = page ? `${page} | ${BASE}` : `${BASE} - Resume Builder`;
    return () => { document.title = `${BASE} - Resume Builder`; };
  }, [page]);
}
