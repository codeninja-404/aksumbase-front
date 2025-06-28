import { useEffect, useState } from "react";
import { message } from "antd";
import apiRequest from "../../lib/apiRequest";

function useContactInfo() {
  const [contactInfo, setContactInfo] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [contactId, setContactId] = useState(null);

  const fetchContactInfo = async () => {
    setIsLoading(true);
    try {
      const res = await apiRequest.get("/contact-information");
      if (res.data.success) {
        const data = res.data.data;
        setContactInfo(data);
        setContactId(data.id);
      } else {
        message.error("Failed to load contact information");
      }
    } catch (err) {
      console.error(err);
      message.error("Error fetching contact information");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchContactInfo();
  }, []);

  return {
    contactInfo,
    contactId,
    isLoading,
    refetch: fetchContactInfo,
  };
}

export default useContactInfo;
