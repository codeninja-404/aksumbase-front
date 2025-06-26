import { useEffect, useState } from "react";
import { message } from "antd";
import apiRequest from "../../lib/apiRequest";

function useGetEstimate() {
  const [estimates, setEstimates] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [pagination, setPagination] = useState({
    current: 1,
    pageSize: 10,
    total: 0,
  });

  const fetchEstimates = async (page = 1, limit = 10) => {
    setIsLoading(true);
    try {
      const response = await apiRequest.get(
        `/admin/get-estimate?page=${page}&limit=${limit}`
      );

      const estimateData = response?.data?.data || [];

      const transformed = estimateData.map((item) => ({
        id: item.id || item._id || Math.random(),
        email: item.email || "",
        createdAt: item.createdAt || "",
      }));

      setEstimates(transformed);
      setPagination({
        current: page,
        pageSize: limit,
        total: response?.data?.pagination?.total || 0,
      });
      setError(null);
    } catch (err) {
      console.error("Error fetching estimates:", err);
      setError(err);
      message.error("Failed to load estimates");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchEstimates(pagination.current, pagination.pageSize);
  }, []);

  return {
    estimates,
    isLoading,
    error,
    pagination,
    fetchEstimates,
  };
}

export default useGetEstimate;
