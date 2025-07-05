import { useState, useEffect } from "react";
import apiRequest from "../../lib/apiRequest";

const useGetRolePackDetails = ({ slug }) => {
  const [pkg, setPkg] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchPackage = async () => {
      setIsLoading(true);
      setError(null);
      try {
        const res = await apiRequest.get(`/role-package/${slug}`);
        console.log("useGetRolePackDetails: API response =", res.data); // Debug log
        if (res.data.success && res.data.data) {
          setPkg(res.data.data);
        } else {
          setError(new Error(res.data.message || "Package not found"));
          setPkg(null);
        }
      } catch (err) {
        console.error("useGetRolePackDetails: Error =", err); // Debug log
        setError(err);
        setPkg(null);
      } finally {
        setIsLoading(false);
      }
    };
    if (slug) {
      fetchPackage();
    }
  }, [slug]);

  return { pkg, isLoading, error };
};

export default useGetRolePackDetails;
