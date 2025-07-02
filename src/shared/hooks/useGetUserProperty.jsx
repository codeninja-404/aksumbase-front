import { message } from "antd";
import { useEffect, useState } from "react";
import apiRequest from "../../lib/apiRequest";

function useGetUserProperty({
  statusFilter = "",
  isSold = "",
  isRent = "",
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
          ...(isSold && { isSold: isSold }),
          ...(isRent && { isRent: isRent }),
        }).toString();

        const response = await apiRequest.get(`/user/property?${query}`);
        let { data, pagination: serverPagination } = response.data;

        // If isRent filter is enabled, exclude rented properties
        // if (isRent) {
        //   data = data?.filter((property) => !property.isRent);
        //   serverPagination = {
        //     ...serverPagination,
        //     total: data.length,
        //   };
        // }

        setProperties(data);
        setPagination(serverPagination);
      } catch (error) {
        console.error(error);
        message.error("Failed to load user properties");
      } finally {
        setIsLoading(false);
      }
    };

    fetchProperties();
  }, [statusFilter, search, page, limit, isSold, isRent]);

  return { properties, pagination, isLoading };
}

export default useGetUserProperty;
