import { useState, useEffect } from "react";
import { message } from "antd";
import apiRequest from "../../lib/apiRequest";

function useGetAdminData() {
  const [admins, setAdmins] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  const [filters, setFilters] = useState({
    search: "",
    email: "",
    zipCode: "",
    city: "",
    state: "",
    address: "",
  });

  const [pagination, setPagination] = useState({
    current: 1,
    pageSize: 10,
    total: 0,
  });

  const fetchAdmins = async (
    page = pagination.current,
    limit = pagination.pageSize,
    extraFilters = filters
  ) => {
    setIsLoading(true);
    try {
      const queryParams = new URLSearchParams({
        page: page.toString(),
        limit: limit.toString(),
      });

      // Append filters if they exist
      Object.entries(extraFilters).forEach(([key, value]) => {
        if (value) {
          queryParams.append(key, value);
        }
      });

      const response = await apiRequest.get(`/admin/all-admin?${queryParams}`);
      const data = response?.data?.data || [];

      const transformed = data.map((admin) => ({
        id: admin.id || admin._id || Math.random(),
        username: admin.username || "",
        email: admin.email || "",
        role: admin.role || "",
        zipCode: admin.zipCode || "",
        city: admin.city || "",
        state: admin.state || "",
        address: admin.address || "",
        phone: admin.phone || "",
        status: admin.status || "",
        createdAt: admin.createdAt || "",
        updatedAt: admin.updatedAt || "",
      }));

      setAdmins(transformed);
      setPagination({
        current: page,
        pageSize: limit,
        total: response?.data?.pagination?.total || 0,
      });
      setError(null);
    } catch (err) {
      console.error("Error fetching admins:", err);
      setError(err);
      message.error("Failed to load admin data");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchAdmins();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return {
    admins,
    isLoading,
    error,
    pagination,
    filters,
    setFilters,
    fetchAdmins,
  };
}

export default useGetAdminData;
