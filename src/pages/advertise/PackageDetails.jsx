// import React, { useContext, useEffect, useState } from "react";
// import { useLocation, useNavigate, useParams } from "react-router-dom";
// import { Button, message, Select } from "antd";
// import { AuthContext } from "../../context/AuthContext";
// import useSiteConfiguration from "../../shared/hooks/useSiteConfiguration";
// import useGetRolePackDetails from "../../shared/hooks/useGetRolePackDetails";
// import { CheckCircle } from "lucide-react";

// const { Option } = Select;

// const PackageDetails = () => {
//   const { state } = useLocation();
//   const { slug } = useParams();
//   const navigate = useNavigate();
//   const { currentUser } = useContext(AuthContext);
//   const { config } = useSiteConfiguration();
//   const { pkg, isLoading, error } = useGetRolePackDetails({ slug });
//   const [selectedDays, setSelectedDays] = useState(30);

//   useEffect(() => {
//     console.log("PackageDetails: slug =", slug);
//     console.log("PackageDetails: pkg =", pkg);
//     console.log("PackageDetails: isLoading =", isLoading);
//     console.log("PackageDetails: error =", error);
//   }, [slug, pkg, isLoading, error]);

//   if (isLoading) {
//     return (
//       <div className="min-h-screen bg-gray-50 flex items-center justify-center">
//         <div className="text-center">
//           <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
//           <h2 className="text-2xl font-semibold text-gray-800 mt-4">
//             Loading Package...
//           </h2>
//         </div>
//       </div>
//     );
//   }

//   if (error || !pkg) {
//     return (
//       <div className="min-h-screen bg-gray-50 flex items-center justify-center">
//         <div className="text-center">
//           <h2 className="text-3xl font-bold text-red-500 mb-4">
//             {error ? "Error Loading Package" : "Package Not Found"}
//           </h2>
//           <p className="text-gray-600 mb-6">
//             {error
//               ? error.message || "An error occurred while fetching the package."
//               : "The package with the specified slug does not exist."}
//           </p>
//           <Button
//             type="primary"
//             onClick={() => navigate("/advertise")}
//             className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg transition-transform transform hover:scale-105"
//           >
//             Back to Packages
//           </Button>
//         </div>
//       </div>
//     );
//   }

//   const handlePurchase = () => {
//     if (!currentUser.email) {
//       message.error("Please log in to proceed.");
//       return;
//     }
//     const adjustedListingLimit = pkg.listingLimit * (selectedDays / 30);
//     const totalPrice = pkg.singleListingPrice * adjustedListingLimit;
//     message.success(
//       `Proceeding to purchase ${
//         pkg.name
//       } for ${selectedDays} days with ${adjustedListingLimit} listings at $${totalPrice.toFixed(
//         2
//       )}`
//     );
//   };

//   const adjustedListingLimit = pkg.listingLimit * (selectedDays / 30);
//   const totalPrice = pkg.singleListingPrice * adjustedListingLimit;

//   return (
//     <div className="min-h-screen bg-gray-50 py-8 px-4 sm:px-8">
//       <div className="max-w-5xl mx-auto">
//         <Button
//           type="link"
//           onClick={() => navigate("/advertise")}
//           className="text-blue-600 hover:text-blue-800 text-lg font-medium mb-6 flex items-center"
//         >
//           <svg
//             className="w-5 h-5 mr-2"
//             fill="none"
//             stroke="currentColor"
//             viewBox="0 0 24 24"
//             xmlns="http://www.w3.org/2000/svg"
//           >
//             <path
//               strokeLinecap="round"
//               strokeLinejoin="round"
//               strokeWidth="2"
//               d="M15 19l-7-7 7-7"
//             />
//           </svg>
//           Back to All Packages
//         </Button>

//         <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
//           {/* Left: Package Image and Details */}
//           <div className="lg:col-span-2">
//             <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
//               <img
//                 src={
//                   pkg.image ||
//                   "https://img.freepik.com/free-vector/subscription-concept-illustration_114360-4941.jpg"
//                 }
//                 alt={pkg.name}
//                 className="w-full h-64 object-cover"
//               />
//               <div className="p-6">
//                 <h1 className="text-3xl font-bold text-gray-800 mb-2 capitalize">
//                   {pkg.name}
//                 </h1>
//                 <p className="text-lg text-gray-600 mb-4">
//                   Role: {pkg.roleName.replace(/_/g, " ")}
//                 </p>
//                 <div className="mb-6">
//                   <h2 className="text-xl font-semibold text-gray-800 mb-3">
//                     Features
//                   </h2>
//                   <ul className="space-y-2">
//                     {pkg.features.map((feature, index) => (
//                       <li
//                         key={index}
//                         className="flex items-center text-gray-600"
//                       >
//                         <CheckCircle className="w-5 h-5 text-green-500 mr-2" />
//                         {feature}
//                       </li>
//                     ))}
//                   </ul>
//                 </div>
//                 <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
//                   <div>
//                     <p className="text-gray-600">
//                       <strong>Single Listing Price:</strong> $
//                       {pkg.singleListingPrice.toFixed(2)}
//                     </p>
//                     <p className="text-gray-600">
//                       <strong>Base Listing Limit:</strong> {pkg.listingLimit}{" "}
//                       listings
//                     </p>
//                   </div>
//                   <div>
//                     <p className="text-gray-600">
//                       <strong>Base Duration:</strong> 30 days
//                     </p>
//                   </div>
//                 </div>
//               </div>
//             </div>
//           </div>

//           {/* Right: Checkout Panel */}
//           <div className="lg:col-span-1">
//             <div className="bg-white rounded-2xl shadow-lg p-6 sticky top-4">
//               <h2 className="text-2xl font-semibold text-gray-800 mb-4">
//                 Checkout
//               </h2>
//               <div className="mb-4">
//                 <label className="block text-gray-600 font-medium mb-2">
//                   Select Duration
//                 </label>
//                 <Select
//                   value={selectedDays}
//                   onChange={(value) => setSelectedDays(value)}
//                   style={{ width: "100%" }}
//                   className="rounded-lg"
//                   size="large"
//                 >
//                   {[30, 60, 90, 120, 150, 180].map((days) => (
//                     <Option key={days} value={days}>
//                       {days} Days
//                     </Option>
//                   ))}
//                 </Select>
//               </div>
//               <div className="mb-6">
//                 <h3 className="text-lg font-semibold text-gray-800 mb-2">
//                   Order Summary
//                 </h3>
//                 <div className="flex justify-between text-gray-600">
//                   <span>Single Listing Price:</span>
//                   <span>${pkg.singleListingPrice.toFixed(2)}</span>
//                 </div>
//                 <div className="flex justify-between text-gray-600">
//                   <span>Listing Limit:</span>
//                   <span>{adjustedListingLimit} listings</span>
//                 </div>
//                 <div className="flex justify-between text-gray-600">
//                   <span>Duration:</span>
//                   <span>{selectedDays} days</span>
//                 </div>
//                 <div className="flex justify-between font-semibold text-gray-800 mt-2">
//                   <span>Total Price:</span>
//                   <span>${totalPrice.toFixed(2)}</span>
//                 </div>
//               </div>
//               <Button
//                 type="primary"
//                 size="large"
//                 onClick={handlePurchase}
//                 className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg font-semibold transition-transform transform hover:scale-105"
//               >
//                 Proceed to Purchase
//               </Button>
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default PackageDetails;
import { Button, message, Modal, Select, Typography } from "antd";
import { useContext, useEffect, useState } from "react";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import { AuthContext } from "../../context/AuthContext";
import useGetRolePackDetails from "../../shared/hooks/useGetRolePackDetails";
import useSiteConfiguration from "../../shared/hooks/useSiteConfiguration";

import { CheckCircle } from "lucide-react";
import apiRequest from "../../lib/apiRequest";

const { Option } = Select;
const { Paragraph } = Typography;

const PackageDetails = () => {
  const { state } = useLocation();
  const { slug } = useParams();
  const navigate = useNavigate();
  const { currentUser } = useContext(AuthContext);
  const { config } = useSiteConfiguration();
  const { pkg, isLoading, error } = useGetRolePackDetails({ slug });
  const [selectedDays, setSelectedDays] = useState(30);
  const [modalVisible, setModalVisible] = useState(false);
  const [isPurchasing, setIsPurchasing] = useState(false);

  useEffect(() => {
    console.log("PackageDetails: slug =", slug);
    console.log("PackageDetails: pkg =", pkg);
    console.log("PackageDetails: isLoading =", isLoading);
    console.log("PackageDetails: error =", error);
  }, [slug, pkg, isLoading, error]);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <h2 className="text-2xl font-semibold text-gray-800 mt-4">
            Loading Package...
          </h2>
        </div>
      </div>
    );
  }

  if (error || !pkg) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-3xl font-bold text-red-500 mb-4">
            {error ? "Error Loading Package" : "Package Not Found"}
          </h2>
          <p className="text-gray-600 mb-6">
            {error
              ? error.message || "An error occurred while fetching the package."
              : "The package with the specified slug does not exist."}
          </p>
          <Button
            type="primary"
            onClick={() => navigate("/advertise")}
            className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg transition-transform transform hover:scale-105"
          >
            Back to Packages
          </Button>
        </div>
      </div>
    );
  }

  const adjustedListingLimit = pkg.listingLimit * (selectedDays / 30);
  const totalPrice = pkg.singleListingPrice * adjustedListingLimit;

  const handlePurchase = () => {
    if (!currentUser?.email || !currentUser?.id) {
      message.error("Please log in to proceed.");
      navigate("/login");
      return;
    }
    setModalVisible(true);
  };

  const handleModalOk = async () => {
    setIsPurchasing(true);
    try {
      const formData = new FormData();
      formData.append("rolePackageId", pkg.id);
      formData.append("durationDays", selectedDays);
      // formData.append("userId", currentUser.id);

      const res = await apiRequest.post("/purchase-intent", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      if (res.data.success) {
        window.location.href = res.data.url;
        message.success("Redirecting to payment...");
        setModalVisible(false);
      } else {
        throw new Error(res.data.message || "Failed to initiate purchase");
      }
    } catch (error) {
      console.error("Purchase error:", error);
      message.error(
        error?.response?.data?.error?.toString() ||
          "Failed to complete the purchase. Please try again."
      );
    } finally {
      setIsPurchasing(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4 sm:px-8">
      <div className="max-w-5xl mx-auto">
        <Button
          type="link"
          onClick={() => navigate("/advertise")}
          className="text-blue-600 hover:text-blue-800 text-lg font-medium mb-6 flex items-center"
        >
          <svg
            className="w-5 h-5 mr-2"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M15 19l-7-7 7-7"
            />
          </svg>
          Back to All Packages
        </Button>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left: Package Image and Details */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
              <img
                src={
                  pkg.image ||
                  "https://img.freepik.com/free-vector/subscription-concept-illustration_114360-4941.jpg"
                }
                alt={pkg.name}
                className="w-full h-64 object-cover"
              />
              <div className="p-6">
                <h1 className="text-3xl font-bold text-gray-800 mb-2 capitalize">
                  {pkg.name}
                </h1>
                <p className="text-lg text-gray-600 mb-4">
                  Role: {pkg.roleName.replace(/_/g, " ")}
                </p>
                <div className="mb-6">
                  <h2 className="text-xl font-semibold text-gray-800 mb-3">
                    Features
                  </h2>
                  <ul className="space-y-2">
                    {pkg.features.map((feature, index) => (
                      <li
                        key={index}
                        className="flex items-center text-gray-600"
                      >
                        <CheckCircle className="w-5 h-5 text-green-500 mr-2" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <p className="text-gray-600">
                      <strong>Single Listing Price:</strong> $
                      {pkg.singleListingPrice.toFixed(2)}
                    </p>
                    <p className="text-gray-600">
                      <strong>Base Listing Limit:</strong> {pkg.listingLimit}{" "}
                      listings
                    </p>
                  </div>
                  <div>
                    <p className="text-gray-600">
                      <strong>Base Duration:</strong> 30 days
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Checkout Panel */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-2xl shadow-lg p-6 sticky top-4">
              <h2 className="text-2xl font-semibold text-gray-800 mb-4">
                Checkout
              </h2>
              <div className="mb-4">
                <label className="block text-gray-600 font-medium mb-2">
                  Select Duration
                </label>
                <Select
                  value={selectedDays}
                  onChange={(value) => setSelectedDays(value)}
                  style={{ width: "100%" }}
                  className="rounded-lg"
                  size="large"
                >
                  {[
                    30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330, 360,
                  ].map((days) => (
                    <Option key={days} value={days}>
                      {days} Days
                    </Option>
                  ))}
                </Select>
              </div>
              <div className="mb-6">
                <h3 className="text-lg font-semibold text-gray-800 mb-2">
                  Order Summary
                </h3>
                <div className="flex justify-between text-gray-600">
                  <span>Single Listing Price:</span>
                  <span>${pkg.singleListingPrice.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-gray-600">
                  <span>Listing Limit:</span>
                  <span>{adjustedListingLimit} listings</span>
                </div>
                <div className="flex justify-between text-gray-600">
                  <span>Duration:</span>
                  <span>{selectedDays} days</span>
                </div>
                <div className="flex justify-between font-semibold text-gray-800 mt-2">
                  <span>Total Price:</span>
                  <span>${totalPrice.toFixed(2)}</span>
                </div>
              </div>
              <Button
                type="primary"
                size="large"
                onClick={handlePurchase}
                className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg font-semibold transition-transform transform hover:scale-105"
              >
                Proceed to Purchase
              </Button>
            </div>
          </div>
        </div>

        {/* Purchase Confirmation Modal */}
        <Modal
          title={`Purchase ${pkg.name}`}
          open={modalVisible}
          onOk={handleModalOk}
          onCancel={() => setModalVisible(false)}
          okText="Proceed to Payment"
          cancelText="Cancel"
          confirmLoading={isPurchasing}
          okButtonProps={{
            style: {
              borderRadius: 6,
              backgroundColor: "#005EFF",
              borderColor: "#005EFF",
              color: "#FFFFFF",
            },
          }}
          cancelButtonProps={{ style: { borderRadius: 6 } }}
        >
          <div style={{ marginBottom: 20 }}>
            <Paragraph style={{ fontSize: 16, color: "#2C3E50" }}>
              Confirm your purchase of <strong>{pkg.name}</strong> for{" "}
              <strong>{selectedDays} days</strong> with{" "}
              <strong>{adjustedListingLimit} listings</strong> at{" "}
              <strong>${totalPrice.toFixed(2)}</strong>.
            </Paragraph>
            <Paragraph style={{ fontSize: 13, color: "#7F8C8D" }}>
              You'll be redirected to our secure payment processor to complete
              the transaction.
            </Paragraph>
          </div>
        </Modal>
      </div>
    </div>
  );
};

export default PackageDetails;
