import { useCallback, useEffect, useState } from 'react';
import {
  fetchPublicProperties,
  fetchAllPropertiesForAdmin,
  fetchFeaturedProperties,
  fetchPropertyById,
} from '../features/properties/propertyService';

export function usePublicProperties() {
  const [properties, setProperties] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const reload = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const items = await fetchPublicProperties();
      setProperties(items);
    } catch (err) {
      setError(err?.message || 'Unable to load properties right now.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    reload();
  }, [reload]);

  return { properties, loading, error, reload };
}

export function useFeaturedProperties(limitCount = 4) {
  const [properties, setProperties] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const reload = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const items = await fetchFeaturedProperties(limitCount);
      setProperties(items);
    } catch (err) {
      setError(err?.message || 'Unable to load featured properties.');
    } finally {
      setLoading(false);
    }
  }, [limitCount]);

  useEffect(() => {
    reload();
  }, [reload]);

  return { properties, loading, error, reload };
}

export function useAdminProperties() {
  const [properties, setProperties] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const reload = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const items = await fetchAllPropertiesForAdmin();
      setProperties(items);
    } catch (err) {
      setError(err?.message || 'Unable to load listings.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    reload();
  }, [reload]);

  return { properties, setProperties, loading, error, reload };
}

export function usePropertyDetail(propertyId, { allowDraft = false } = {}) {
  const [property, setProperty] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const reload = useCallback(async () => {
    if (!propertyId) return;
    setLoading(true);
    setError(null);
    try {
      const item = await fetchPropertyById(propertyId, { allowDraft });
      setProperty(item);
    } catch (err) {
      setError(err?.message || 'Unable to load property details.');
    } finally {
      setLoading(false);
    }
  }, [propertyId, allowDraft]);

  useEffect(() => {
    reload();
  }, [reload]);

  return { property, loading, error, reload };
}
