import { Link } from 'react-router-dom';
import { Compass } from 'lucide-react';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';
import { Button } from '../../components/common/Button';

export function NotFoundPage() {
  useDocumentTitle('Page Not Found');

  return (
    <div className="flex min-h-[70vh] items-center justify-center px-4 py-20">
      <div className="card-surface max-w-md w-full p-8 text-center">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-[#EAF1EE] text-[#173F35]">
          <Compass className="h-6 w-6" aria-hidden="true" />
        </div>
        <p className="mt-5 text-xs font-semibold uppercase tracking-widest text-[#C7A66A]">
          Error 404
        </p>
        <h1 className="mt-2 text-2xl font-bold text-[#18221F]">Page not found</h1>
        <p className="mt-2 text-sm leading-relaxed text-[#68736E]">
          The page you are looking for does not exist or may have been moved.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Link to="/">
            <Button>Go Home</Button>
          </Link>
          <Link to="/properties">
            <Button variant="secondary">Browse Properties</Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
