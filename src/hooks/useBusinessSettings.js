import { useCallback, useEffect, useState } from 'react';
import { fetchBusinessSettings } from '../features/settings/settingsService';
import { DEFAULT_BUSINESS_SETTINGS } from '../lib/constants';

export function useBusinessSettings() {
  const [settings, setSettings] = useState(DEFAULT_BUSINESS_SETTINGS);
  const [loading, setLoading] = useState(true);

  const reload = useCallback(async () => {
    setLoading(true);
    try {
      const data = await fetchBusinessSettings();
      setSettings(data);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    reload();
  }, [reload]);

  return { settings, setSettings, loading, reload };
}
