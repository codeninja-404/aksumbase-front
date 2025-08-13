import { useState, useEffect, useCallback } from "react";
import apiRequest from "../../../lib/apiRequest";

const usePropertyNotifications = (initialPage = 1, initialLimit = 10) => {
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(false);
  const [pagination, setPagination] = useState({
    page: initialPage,
    limit: initialLimit,
    total: 0,
  });

  // Fetch notifications function
  const fetchNotifications = useCallback(
    async (page = pagination.page, limit = pagination.limit) => {
      setLoading(true);
      try {
        const { data } = await apiRequest.get(
          `/admin/property-is-read-notifications?page=${page}&limit=${limit}`
        );

        if (data.success) {
          setNotifications(data.notifications);
          setPagination((prev) => ({
            ...prev,
            page,
            limit,
            total: data.pagination?.total || data.notifications.length,
          }));
        }
      } catch (error) {
        console.error("Failed to fetch notifications:", error);
      } finally {
        setLoading(false);
      }
    },
    [pagination.page, pagination.limit]
  );

  // Initial fetch
  useEffect(() => {
    fetchNotifications();

    // Optional polling
    const interval = setInterval(() => {
      fetchNotifications();
    }, 30000);

    return () => clearInterval(interval);
  }, [fetchNotifications]);

  return { notifications, loading, pagination, fetchNotifications };
};

export default usePropertyNotifications;
