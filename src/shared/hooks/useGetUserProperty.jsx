import { useEffect, useState } from "react";
import { message } from "antd";
import apiRequest from "../../lib/apiRequest";

function useGetUserProperty({
  statusFilter = "",
  search = "",
  page = 1,
  limit = 10,
}) {
  const [properties, setProperties] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [pagination, setPagination] = useState({
    total: 0,
    skip: 0,
    limit: 10,
  });

  useEffect(() => {
    const fetchProperties = async () => {
      setIsLoading(true);

      try {
        const query = new URLSearchParams({
          page: page.toString(),
          limit: limit.toString(),
          ...(statusFilter && { status: statusFilter }),
          ...(search && { search }),
        }).toString();

        const response = await apiRequest.get(`/user/property?${query}`);
        const { data, pagination } = response.data;

        console.log();

        const transformed = data.map((item) => ({
          id: item.id,
          name: item.title || "Unnamed Property",
          location: item.location || "Unknown",
          slug: item.slug,
          price: item.price,
          status: item.status,
          createdAt: item.createdAt,
          updatedAt: item.updatedAt,
        }));

        setProperties(transformed);
        setPagination(pagination);
      } catch (error) {
        console.error(error);
        message.error("Failed to load user properties");
      } finally {
        setIsLoading(false);
      }
    };

    fetchProperties();
  }, [statusFilter, search, page, limit]);

  return { properties, pagination, isLoading };
}

export default useGetUserProperty;
