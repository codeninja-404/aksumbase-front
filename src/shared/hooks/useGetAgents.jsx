import { useEffect, useState } from "react";
import { message } from "antd";
import apiRequest from "../../lib/apiRequest";

const useGetAgents = (filters = {}, limit = 10, page = 1) => {
  const [agentsByRole, setAgentsByRole] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [pagination, setPagination] = useState({
    total: 0,
    limit,
    page,
  });

  useEffect(() => {
    const fetchAgents = async () => {
      setIsLoading(true);
      try {
        const queryParams = new URLSearchParams();

        if (filters.role) queryParams.append("role", filters.role || "");
        if (filters.search) queryParams.append("search", filters.search || "");
        if (filters.address)
          queryParams.append("address", filters.address || "");
        if (filters.city) queryParams.append("city", filters.city || "");
        if (filters.state) queryParams.append("state", filters.state || "");
        if (filters.zipCode)
          queryParams.append("zipCode", filters.zipCode || "");
        if (filters.phone) queryParams.append("phone", filters.phone || "");
        if (filters.email) queryParams.append("email", filters.email || "");

        queryParams.append("limit", limit);
        queryParams.append("page", page);

        const res = await apiRequest.get(`/user/by-role?${queryParams}`);
        if (!res.data.success) throw new Error("API request failed");

        const mappedAgents = (res.data.data || []).map((item) => ({
          id: item.id,
          name: item.username || "Unknown Agent",
          image: item.avatar || "/User-Profile-PNG-Free-Image.png",
          rating: item.averageRating || 0,
          reviews: item.totalReviews || 0,
          specialties: [],
          languages: [],
          brokerage: "",
          city: item.city || "Unknown",
          recentActivity: "",
          contactInfo: { email: item.email || "", phone: item.phone || "" },
        }));

        setAgentsByRole(mappedAgents);
        setPagination({
          total: res.data.pagination?.total || 0,
          limit: res.data.pagination?.limit || limit,
          page: 1,
        });

        if (mappedAgents.length === 0) {
          message.warning("No agents found for the given criteria.");
        }
      } catch (err) {
        console.error(err);
        setAgentsByRole([]);
        message.error("Failed to fetch agents.");
      } finally {
        setIsLoading(false);
      }
    };

    fetchAgents();
  }, [JSON.stringify(filters), limit, page]);

  return { agentsByRole, isLoading, pagination };
};

export default useGetAgents;
