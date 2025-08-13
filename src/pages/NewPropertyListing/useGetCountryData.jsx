import { useState, useEffect } from "react";
import { apiRequest } from "../../lib/apiRequest";

const useGetCountryData = () => {
  const [countries, setCountries] = useState([]);
  const [loading2, setLoading] = useState(false);

  // Fetch countries function
  const fetchCountries = async () => {
    setLoading(true);
    try {
      const { data } = await apiRequest.get("/get-country"); // API route
      if (data.success) {
        setCountries(data.data);
      }
    } catch (error) {
      console.error("Failed to fetch countries:", error);
    } finally {
      setLoading(false);
    }
  };

  // Initial fetch
  useEffect(() => {
    fetchCountries();
  }, []);

  return { countries, loading2, fetchCountries };
};

export default useGetCountryData;
