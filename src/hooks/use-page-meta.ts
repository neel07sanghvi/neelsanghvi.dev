import { useEffect } from 'react';

const setMeta = (selector: string, value: string) => {
  document.querySelector<HTMLMetaElement>(selector)?.setAttribute('content', value);
};

/**
 * Sets the document title, description and canonical/OG URL for the current page,
 * restoring the homepage values when the page unmounts.
 */
export const usePageMeta = (title: string, description?: string) => {
  useEffect(() => {
    const canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    const prev = {
      title: document.title,
      description: document.querySelector('meta[name="description"]')?.getAttribute('content') ?? '',
      canonical: canonical?.href ?? '',
    };
    const url = `https://neelsanghvi.dev${window.location.pathname}`;

    document.title = title;
    setMeta('meta[property="og:title"]', title);
    setMeta('meta[name="twitter:title"]', title);
    setMeta('meta[property="og:url"]', url);
    canonical?.setAttribute('href', url);
    if (description) {
      setMeta('meta[name="description"]', description);
      setMeta('meta[property="og:description"]', description);
      setMeta('meta[name="twitter:description"]', description);
    }

    return () => {
      document.title = prev.title;
      setMeta('meta[property="og:title"]', prev.title);
      setMeta('meta[name="twitter:title"]', prev.title);
      setMeta('meta[name="description"]', prev.description);
      setMeta('meta[property="og:description"]', prev.description);
      setMeta('meta[name="twitter:description"]', prev.description);
      setMeta('meta[property="og:url"]', prev.canonical);
      canonical?.setAttribute('href', prev.canonical);
    };
  }, [title, description]);
};
