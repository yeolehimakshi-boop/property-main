import { useEffect } from 'react';

export function useDocumentTitle(title) {
  useEffect(() => {
    document.title = title
      ? `${title} | EstatePro`
      : 'EstatePro — Modern Real Estate & Property Advisory';
  }, [title]);
}
