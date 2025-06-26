import { useEffect, useState } from "react";
import { message } from "antd";
import apiRequest from "../../lib/apiRequest";

function useSocialNetwork() {
  const [socialLinks, setSocialLinks] = useState(null);
  const [socialId, setSocialId] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  const fetchSocialLinks = async () => {
    setIsLoading(true);
    try {
      const res = await apiRequest.get("/social-network");
      if (res.data.success) {
        setSocialLinks(res.data.data);
        setSocialId(res.data.data.id);
      } else {
        message.error("Failed to load social network information");
      }
    } catch (err) {
      console.error("Error fetching social network data:", err);
      message.error("Error loading social network data");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchSocialLinks();
  }, []);

  return {
    socialLinks,
    socialId,
    isLoading,
    refetch: fetchSocialLinks,
  };
}

export default useSocialNetwork;
