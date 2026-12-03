import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

const ScrollToTop = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    // Nuclear option: destroy Lenis if it exists, force scroll to top
    // Lenis stores its instance on the html element or globally
    const html = document.documentElement;
    const body = document.body;

    // Remove lenis classes that might interfere
    html.classList.remove('lenis', 'lenis-smooth');
    html.style.scrollBehavior = 'auto';
    body.style.scrollBehavior = 'auto';

    // Force both scroll containers to top
    html.scrollTop = 0;
    body.scrollTop = 0;
    window.scrollTo(0, 0);

    // Do it again after a frame (Lenis might restore position)
    requestAnimationFrame(() => {
      html.scrollTop = 0;
      body.scrollTop = 0;
      window.scrollTo(0, 0);
    });

    // And once more after a delay
    const t1 = setTimeout(() => {
      html.scrollTop = 0;
      body.scrollTop = 0;
      window.scrollTo(0, 0);
    }, 50);

    const t2 = setTimeout(() => {
      html.scrollTop = 0;
      body.scrollTop = 0;
      window.scrollTo(0, 0);
      // Restore smooth behavior after we're sure we're at top
      html.style.scrollBehavior = '';
      body.style.scrollBehavior = '';
    }, 150);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, [pathname]);

  return null;
};

export default ScrollToTop;
