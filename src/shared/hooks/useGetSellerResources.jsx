import { useEffect, useState } from "react";
import { message } from "antd";
import apiRequest from "../../lib/apiRequest";
// Adjust the path as needed

function useGetSellerResources() {
  const [resources, setResources] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchResources = async () => {
      try {
        const res = await apiRequest.get("/seller-resources");

        if (res.data.success) {
          const normalized = res.data.data.map((r) => ({
            ...r,
            descriptionItems: Array.isArray(r.description)
              ? r.description
              : [""],
          }));

          setResources(normalized);
        }
      } catch (err) {
        message.error("Failed to load seller resources.");
      } finally {
        setIsLoading(false);
      }
    };

    fetchResources();
  }, []);

  return { resources, isLoading };
}

export default useGetSellerResources;
