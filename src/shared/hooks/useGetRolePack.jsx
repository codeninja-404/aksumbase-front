import { message } from "antd";
import { useEffect, useState } from "react";
import apiRequest from "../../lib/apiRequest";

function useGetRolePack() {
  const [packages, setPackages] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null); // added error state

  useEffect(() => {
    const fetchPackages = async () => {
      try {
        const response = await apiRequest.get("/user/role-package-purchase");
        const transformed = response?.data?.allPackages?.map((pkg) => ({
          id: pkg.id,
          name: pkg.name,

          duration: `${pkg.durationDays} days`,
          features: pkg.features,
          role: pkg.roleName,
          image: pkg.image,
          slug: pkg.slug,
          price: pkg.totalPrice,
          day: pkg.durationDays,
          type: "subscription",
        }));

        setPackages(transformed);
        setError(null); // clear any previous error
      } catch (err) {
        console.error(err);
        setError(err); // store the error
        message.error("Failed to load role packages");
      } finally {
        setIsLoading(false);
      }
    };

    fetchPackages();
  }, []);

  return { packages, isLoading, error }; // return error
}

export default useGetRolePack;
