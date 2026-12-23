'use client';

import { useEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';

/**
 * Ensures soft Next.js App Router transitions (especially from scrolled-down footer links)
 * start cleanly at the top of the destination route without disrupting hash jumps on the same path.
 */
export function ScrollToTopOnRouteChange() {
  const pathname = usePathname();
  const prevPathname = useRef(pathname);

  useEffect(() => {
    if (prevPathname.current !== pathname) {
      prevPathname.current = pathname;
      if (!window.location.hash) {
        window.scrollTo({ top: 0, left: 0, behavior: 'instant' as ScrollBehavior });
      }
    }
  }, [pathname]);

  return null;
}
