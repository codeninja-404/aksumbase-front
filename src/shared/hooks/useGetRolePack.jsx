import { message } from "antd";
import { useEffect, useState } from "react";
import apiRequest from "../../lib/apiRequest";

function useGetRolePack() {
  const [packages, setPackages] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchPackages = async () => {
      try {
        const response = await apiRequest.get("/user/role-package-purchase");
        console.log(response, "response ");

        const transformed = response?.data?.data?.map((pkg) => ({
          id: pkg.id,
          name: pkg.name,
          price: pkg.price,
          duration: `${pkg.durationDays} days`,
          features: pkg.features,
          role: pkg.roleName,
          type: "subscription",
        }));

        setPackages(transformed);
      } catch (error) {
        console.error(error);
        message.error("Failed to load role packages");
      } finally {
        setIsLoading(false);
      }
    };

    fetchPackages();
  }, []);

  return { packages, isLoading };
}

export default useGetRolePack;
