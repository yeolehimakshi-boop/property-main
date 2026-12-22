import { useCallback, useEffect, useState } from 'react';
import { fetchAllInquiries, fetchInquiryById } from '../features/inquiries/inquiryService';

export function useInquiries() {
  const [inquiries, setInquiries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const reload = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const items = await fetchAllInquiries();
      setInquiries(items);
    } catch (err) {
      setError(err?.message || 'Unable to load inquiries.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    reload();
  }, [reload]);

  return { inquiries, setInquiries, loading, error, reload };
}

export function useInquiryDetail(inquiryId) {
  const [inquiry, setInquiry] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const reload = useCallback(async () => {
    if (!inquiryId) return;
    setLoading(true);
    setError(null);
    try {
      const item = await fetchInquiryById(inquiryId);
      setInquiry(item);
    } catch (err) {
      setError(err?.message || 'Unable to load inquiry details.');
    } finally {
      setLoading(false);
    }
  }, [inquiryId]);

  useEffect(() => {
    reload();
  }, [reload]);

  return { inquiry, setInquiry, loading, error, reload };
}
