import { useEffect, useState } from "react";
import apiRequest from "../../lib/apiRequest";

function useGetSellBanner() {
  const [sellBanner, setSellBanner] = useState(null);
  const [sellTypes, setSellTypes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [bannerRes, typesRes] = await Promise.all([
          apiRequest.get("/sell-banner"),
          apiRequest.get("/sell-types"),
        ]);

        setSellBanner(bannerRes.data.data);
        setSellTypes(typesRes.data.data);
      } catch (err) {
        setError(err);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  return { sellBanner, sellTypes, loading, error };
}

export default useGetSellBanner;
