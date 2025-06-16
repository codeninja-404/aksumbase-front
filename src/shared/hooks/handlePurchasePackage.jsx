import { message } from "antd";
import apiRequest from "../../lib/apiRequest";

const handlePurchasePackage = async (packageId, currentUser) => {
  if (!currentUser || !currentUser.id) {
    message.error("Please log in to make a purchase.");
    return;
  }

  const purchaseData = {
    userId: currentUser.id,
    rolePackageId: packageId,
  };

  try {
    const response = await apiRequest.post("/purchase", purchaseData);
    console.log(response);
    message.success(`Successfully purchased the role package.`);
  } catch (error) {
    console.error("Purchase error:", error);
    message.error(
      error?.response?.data?.error?.toString() ||
        "Failed to complete the purchase. Please try again."
    );
  }
};

export default handlePurchasePackage;
