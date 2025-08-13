import { useCallback, useEffect, useState } from "react";
import apiRequest from "../lib/apiRequest";

const useCountry = (filters = {}) => {
  const [country, setCountry] = useState([]);
  const [pagination, setPagination] = useState({
    total: 0,
    page: 1,
    limit: 10,
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchCountry = useCallback(async () => {
    setLoading(true);
    setError(null);

    try {
      const response = await apiRequest.get(`/country`, { params: filters });
      setCountry(response.data.data || []);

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
    fetchCountry();
  }, [fetchCountry]);

  return {
    country,
    pagination,
    loading,
    error,
    refetch: fetchCountry,
  };
};

export default useCountry;
