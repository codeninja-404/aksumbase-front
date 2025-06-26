import { useEffect, useState } from "react";
import { message } from "antd";
import apiRequest from "../../lib/apiRequest";

function useGetContactUsers() {
  const [contacts, setContacts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [pagination, setPagination] = useState({
    current: 1,
    pageSize: 10,
    total: 0,
  });

  const fetchContacts = async (page = 1, limit = 10) => {
    setIsLoading(true);
    try {
      const response = await apiRequest.get(
        `/admin/contact-user?page=${page}&limit=${limit}`
      );
      const contactData = response?.data?.data || [];

      const transformed = contactData.map((user) => ({
        id: user.id || user._id || Math.random(),
        name: user.name || "",
        email: user.email || "",
        subject: user.subject || "",
        message: user.message || "",
        createdAt: user.createdAt || "",
      }));

      setContacts(transformed);
      setPagination({
        current: page,
        pageSize: limit,
        total: response?.data?.pagination?.total || 0,
      });
      setError(null);
    } catch (err) {
      console.error("Error fetching contact users:", err);
      setError(err);
      message.error("Failed to load contact users");
    } finally {
      setIsLoading(false);
    }
  };

  // Initial fetch
  useEffect(() => {
    fetchContacts(pagination.current, pagination.pageSize);
  }, []);

  return {
    contacts,
    isLoading,
    error,
    pagination,
    fetchContacts, // expose fetch for refetch on table change
  };
}

export default useGetContactUsers;
