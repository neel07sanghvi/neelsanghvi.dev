import { Link } from 'react-router-dom';
import { usePageMeta } from '@/hooks/use-page-meta';

const NotFound = () => {
  usePageMeta('Page not found | Neel Sanghvi');

  return (
    <div className="min-h-screen flex items-center justify-center px-6">
      <div className="noise-overlay" />
      <div className="text-center">
        <p className="section-number mb-4">404</p>
        <h1 className="text-4xl md:text-5xl font-heading font-bold text-[hsl(var(--color-text))] mb-4">
          Page not found
        </h1>
        <p className="text-[15px] text-[hsl(var(--color-text-secondary))] mb-8">
          The page you're looking for doesn't exist or has moved.
        </p>
        <Link
          to="/"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-clay text-[hsl(var(--color-bg))] text-[13px] font-medium hover:bg-clay-hover transition-all duration-300"
        >
          Back home
        </Link>
      </div>
    </div>
  );
};

export default NotFound;
