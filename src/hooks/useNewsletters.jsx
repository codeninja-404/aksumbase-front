import { useState, useEffect, useCallback } from "react";
import apiRequest from "../lib/apiRequest";

const useNewsletters = (filters = {}) => {
  const [newsletters, setNewsletters] = useState([]);
  const [summary, setSummary] = useState({});
  const [pagination, setPagination] = useState({
    total: 0,
    page: 1,
    limit: 10,
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchNewsletters = useCallback(async () => {
    setLoading(true);
    setError(null);

    try {
      const params = new URLSearchParams();

      Object.entries(filters).forEach(([key, value]) => {
        if (
          value &&
          value !== "All Status" &&
          value !== "All Segments" &&
          value !== "All Types"
        ) {
          params.append(key, value);
        }
      });

      const response = await apiRequest.get(
        `/newsletters?${params.toString()}`
      );

      setNewsletters(response.data.data || []);
      setSummary(response.data.summary || {});

      if (response.data.pagination) {
        const { total, skip, limit } = response.data.pagination;
        setPagination({
          total,
          page: Math.floor(skip / limit) + 1,
          limit,
        });
      }
    } catch (err) {
      setError(err);
    } finally {
      setLoading(false);
    }
  }, [filters]);

  useEffect(() => {
    fetchNewsletters();
  }, [fetchNewsletters]);

  return {
    newsletters,
    summary,
    pagination,
    loading,
    error,
    refetch: fetchNewsletters,
  };
};

export default useNewsletters;
