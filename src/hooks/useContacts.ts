  import { useState, useEffect, useCallback } from 'react';
  import type { ContactsResponse } from '../types/Contact';
  import { getContacts } from '../api/contactsApi';

  interface Filters {
    q: string;
    tag: string;
    favourite: string;
    sort: string;
    limit: number;
    offset: number;
  }

  export function useContacts() {
    const [data, setData] = useState<ContactsResponse | null>(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [filters, setFilters] = useState<Filters>({
      q: '',
      tag: '',
      favourite: '',
      sort: 'last_name_asc',
      limit: 20,
      offset: 0,
    });

    const fetchContacts = useCallback(async () => {
      setLoading(true);
      setError(null);
      try {
        const params: Record<string, unknown> = {
          sort: filters.sort,
          limit: filters.limit,
          offset: filters.offset,
        };
        if (filters.q) params.q = filters.q;
        if (filters.tag) params.tag = filters.tag;
        if (filters.favourite !== '') params.favourite = filters.favourite === 'true';
        const result = await getContacts(params);
        setData(result);
      } catch (e) {
        setError('Failed to load contacts.');
      } finally {
        setLoading(false);
      }
    }, [filters]);

    useEffect(() => {
      fetchContacts();
    }, [fetchContacts]);

    return { data, loading, error, filters, setFilters, refresh: fetchContacts };
  }