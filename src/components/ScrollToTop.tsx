import { useLayoutEffect } from 'react';
import { useLocation } from 'react-router-dom';

/**
 * On every route change: if the URL has a hash (e.g. /#experience), jump to
 * that section; otherwise start the new page at the top.
 */
const ScrollToTop = () => {
  const { pathname, hash } = useLocation();

  useLayoutEffect(() => {
    const html = document.documentElement;
    // Jump instantly, without CSS smooth-scroll or Lenis easing
    html.style.scrollBehavior = 'auto';

    const jump = () => {
      const target = hash ? document.getElementById(hash.slice(1)) : null;
      if (target) {
        target.scrollIntoView({ block: 'start' });
      } else {
        window.scrollTo(0, 0);
      }
    };

    jump();
    // Run again after the next frame in case layout (fonts, lazy content) shifted
    const raf = requestAnimationFrame(() => {
      jump();
      html.style.scrollBehavior = '';
    });

    return () => cancelAnimationFrame(raf);
  }, [pathname, hash]);

  return null;
};

export default ScrollToTop;
