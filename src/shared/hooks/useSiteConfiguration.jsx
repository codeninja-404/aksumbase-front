import { useEffect, useState } from "react";
import { message } from "antd";
import apiRequest from "../../lib/apiRequest";

const useSiteConfiguration = () => {
  const [config, setConfig] = useState(null);
  const [configId, setConfigId] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchSiteConfig = async () => {
    setIsLoading(true);
    try {
      const res = await apiRequest.get("/site-configuration");
      if (res.data.success) {
        setConfig(res.data.data);
        setConfigId(res.data.data.id);
        setError(null);
      } else {
        message.error("Failed to load site configuration");
      }
    } catch (err) {
      console.error("Error fetching site configuration:", err);
      setError(err);
      message.error("Error fetching site configuration");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchSiteConfig();
  }, []);

  return {
    config,
    configId,
    isLoading,
    error,
    refetch: fetchSiteConfig,
  };
};

export default useSiteConfiguration;
