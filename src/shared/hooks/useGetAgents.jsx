import { useEffect, useState } from "react";
import { message } from "antd";
import apiRequest from "../../lib/apiRequest"; // Update to correct path

const useGetAgents = (filters = {}) => {
  const [agentsByRole, setAgentsByRole] = useState([]);
  const [isLoading, setIsLoading] = useState(false);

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

        const res = await apiRequest.get(`/user/by-role?${queryParams}`);
        if (!res.data.success) throw new Error("API request failed");

        const mappedAgents = (res.data.data || []).map((item) => ({
          id: item.id,
          name: item.username || "Unknown Agent",
          image: item.avatar || "https://via.placeholder.com/150",
          rating: item.averageRating || 0,
          reviews: item.totalReviews || 0,
          specialties: [], // Not provided
          languages: [], // Not provided
          brokerage: "", // Not provided
          city: item.city || "Unknown",
          recentActivity: "", // Not provided
          contactInfo: { email: item.email || "", phone: item.phone || "" },
        }));

        setAgentsByRole(mappedAgents);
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
  }, [JSON.stringify(filters)]); // rerun if filters change

  return { agentsByRole, isLoading };
};

export default useGetAgents;
