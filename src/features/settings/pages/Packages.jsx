// import React, { useState, useEffect, useContext } from "react";
// import {
//   Button,
//   Card,
//   Col,
//   Divider,
//   Form,
//   List,
//   Modal,
//   Row,
//   Statistic,
//   Tag,
//   Tooltip,
//   Typography,
//   message as antdMessage,
//   Badge,
// } from "antd";
// import { CheckCircle, Info } from "lucide-react";
// import { useNavigate } from "react-router-dom";
// import apiRequest from "../../../lib/apiRequest";
// import { AuthContext } from "../../../context/AuthContext";
// import { use } from "react";

// const { Title, Text, Paragraph } = Typography;

// // Countdown function
// const getCountdown = (endDate) => {
//   if (!endDate) return "N/A";
//   const now = new Date();
//   const expiry = new Date(endDate);
//   const diffTime = expiry - now;
//   if (diffTime <= 0) return "Expired";
//   const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
//   return `${diffDays} days`;
// };

// // Loading Card Component
// const LoadingCard = () => (
//   <div className="w-full h-[360px] p-4 rounded-xl shadow animate-pulse bg-white flex flex-col justify-between">
//     <div className="space-y-3">
//       <div className="h-6 bg-gray-200 rounded w-3/4" />
//       <div className="h-4 bg-gray-200 rounded w-1/3" />
//       <div className="h-1 bg-gray-100 w-full rounded my-2" />
//       <div className="h-8 bg-gray-200 rounded w-1/2" />
//       <ul className="space-y-2 mt-3">
//         {[...Array(3)].map((_, idx) => (
//           <li key={idx} className="h-4 bg-gray-100 rounded w-5/6" />
//         ))}
//       </ul>
//     </div>
//     <div className="h-10 bg-gray-300 rounded-lg w-full mt-4" />
//   </div>
// );

// const Packages = () => {
//   const navigate = useNavigate();
//   const { currentUser } = useContext(AuthContext);
//   const [apiPackages, setApiPackages] = useState(null);
//   const [isPlansLoading, setIsPlansLoading] = useState(false);
//   const [error, setError] = useState(null);
//   const [modalVisible, setModalVisible] = useState(false);
//   const [modalRenewVisible, setModalRenewVisible] = useState(false);
//   const [selectedPackage, setSelectedPackage] = useState(null);
//   const [isPurchasing, setIsPurchasing] = useState(false);
//   const [form] = Form.useForm();

//   // Fetch data from /user/role-package-purchase
//   useEffect(() => {
//     const fetchPackagesData = async () => {
//       if (!currentUser?.id) return;
//       try {
//         setIsPlansLoading(true);
//         const res = await apiRequest.get(
//           `/user/role-package-purchase?userId=${encodeURIComponent(
//             currentUser.id
//           )}`
//         );
//         if (res.data.success) {
//           setApiPackages(res.data);
//         } else {
//           throw new Error(res.data.message || "Failed to fetch packages");
//         }
//       } catch (err) {
//         setError(err);
//         setApiPackages(null);
//         console.error("Error fetching packages:", err);
//       } finally {
//         setIsPlansLoading(false);
//       }
//     };

//     fetchPackagesData();
//   }, [currentUser?.id]);

//   // Map API packages
//   const packages = Array.isArray(apiPackages?.allPackages)
//     ? apiPackages.allPackages.map((pkg) => ({
//         id: pkg.id,
//         name: pkg.name,
//         role: pkg.roleName,
//         price: pkg.price,
//         duration: `${pkg.durationDays} days`,
//         features: Array.isArray(pkg.features) ? pkg.features : [],
//         type: "subscription",
//       }))
//     : [];

//   // Map active subscription
//   const activeSubscription =
//     apiPackages?.userPurchase && apiPackages?.userPurchase?.rolePackageId
//       ? {
//           id: apiPackages.userPurchase.id,
//           packageId: apiPackages.userPurchase.rolePackageId,
//           type: "subscription",

//           startDate: apiPackages.userPurchase.startDate,
//           endDate: apiPackages.userPurchase.endDate,
//           amount: apiPackages.userPurchase.transaction?.amount,
//           currency: apiPackages.userPurchase.transaction?.currency,
//           paymentMethod: apiPackages.userPurchase.transaction?.method,
//           transactionStatus: apiPackages.userPurchase.transaction?.status,
//           invoiceUrl: apiPackages.userPurchase.transaction?.invoiceUrl,
//         }
//       : null;

//   const activePackage = activeSubscription
//     ? packages.find((pkg) => pkg.id === activeSubscription.packageId) || null
//     : null;

//   // Determine if subscription packages should be shown
//   const showSubscriptionPackages =
//     !apiPackages?.userPurchase?.isActive ||
//     apiPackages?.userPurchase?.isExpired;

//   // Current role
//   const currentRole =
//     currentUser?.role ||
//     (activeSubscription && packages.length > 0
//       ? packages.find((p) => p.id === activeSubscription.packageId)?.role ||
//         "user"
//       : "user");

//   // Static advertisement packages
//   const adPackages = [
//     {
//       id: "listing_boost",
//       name: "Listing Boost",
//       price: 9.99,
//       duration: "7 days",
//       features: [
//         "Top placement in search results and maps",
//         "Premium sponsored badge",
//         "Enhanced listing visibility",
//       ],
//       type: "advertisement",
//     },
//     {
//       id: "profile_boost",
//       name: "Profile Boost",
//       price: 14.99,
//       duration: "7 days",
//       features: [
//         "Highlighted in Agent Finder",
//         "Premium sponsored badge",
//         "Priority profile placement",
//       ],
//       type: "advertisement",
//     },
//     {
//       id: "combo_boost",
//       name: "Combo Boost",
//       price: 19.99,
//       duration: "7 days",
//       features: [
//         "Combined listing and profile boost",
//         "Premium sponsored badge",
//         "Maximum visibility package",
//       ],
//       type: "advertisement",
//     },
//   ];

//   const openRenewPurchaseModal = (pkg) => {
//     if (!currentUser || !currentUser.id) {
//       antdMessage.error("Please log in to make a purchase.");
//       navigate("/login");
//       return;
//     }
//     setSelectedPackage(pkg);
//     setModalRenewVisible(true);
//   };

//   const handleRenewModalOk = async () => {
//     setIsPurchasing(true);
//     try {
//       const formData = new FormData();
//       formData.append("rolePackageId", selectedPackage.id);

//       const res = await apiRequest.post(
//         "/user/role-renew-purchase-intent",
//         formData,
//         {
//           headers: { "Content-Type": "multipart/form-data" },
//         }
//       );

//       if (res.data.success) {
//         window.location.href = res.data.url;
//         antdMessage.success("Redirecting to payment...");
//         setModalVisible(false);
//         setSelectedPackage(null);
//         form.resetFields();
//       }
//     } catch (error) {
//       console.error("Purchase error:", error);
//       antdMessage.error(
//         error?.response?.data?.error?.toString() ||
//           "Failed to complete the purchase. Please try again."
//       );
//     } finally {
//       setIsPurchasing(false);
//     }
//   };

//   const openPurchaseModal = (pkg) => {
//     if (!currentUser || !currentUser.id) {
//       antdMessage.error("Please log in to make a purchase.");
//       navigate("/login");
//       return;
//     }
//     setSelectedPackage(pkg);
//     setModalVisible(true);
//   };

//   const handleModalOk = async () => {
//     setIsPurchasing(true);
//     try {
//       const formData = new FormData();
//       formData.append("rolePackageId", selectedPackage.id);

//       const res = await apiRequest.post("/purchase-intent", formData, {
//         headers: { "Content-Type": "multipart/form-data" },
//       });

//       if (res.data.success) {
//         window.location.href = res.data.url;
//         antdMessage.success("Redirecting to payment...");
//         setModalVisible(false);
//         setSelectedPackage(null);
//         form.resetFields();
//       }
//     } catch (error) {
//       console.error("Purchase error:", error);
//       antdMessage.error(
//         error?.response?.data?.error?.toString() ||
//           "Failed to complete the purchase. Please try again."
//       );
//     } finally {
//       setIsPurchasing(false);
//     }
//   };

//   const renderPackageCard = (pkg, isAd = false, isActive = false) => (
//     <Card
//       key={pkg.id}
//       hoverable={!isActive}
//       bordered={false}
//       style={{
//         height: "100%",
//         display: "flex",
//         flexDirection: "column",
//         justifyContent: "space-between",
//         borderRadius: 10,
//         boxShadow: "0 4px 12px rgba(0,0,0,0.08)",
//         background: "#ffffff",
//         transition: isActive
//           ? "none"
//           : "transform 0.2s ease, box-shadow 0.2s ease",
//         // padding: "6px",
//       }}
//       className={`${
//         isActive ? "" : "hover:-translate-y-1 hover:shadow-lg"
//       } package-card`}
//     >
//       <div style={{ position: "relative" }}>
//         <div
//           style={{
//             display: "flex",
//             justifyContent: "space-between",
//             alignItems: "center",
//             marginBottom: 8,
//           }}
//         >
//           <Title
//             level={4}
//             style={{ margin: 0, fontWeight: 600, color: "#1a1a1a" }}
//           >
//             {pkg.name}
//           </Title>
//           <Tooltip
//             title={isAd ? "Advertisement Package" : "Subscription Package"}
//           >
//             <Info size={14} style={{ color: "#8c8c8c" }} />
//           </Tooltip>
//         </div>
//         {isActive && (
//           <Badge
//             status="success"
//             text="Active"
//             style={{ position: "absolute", top: 0, right: 0, fontSize: 12 }}
//           />
//         )}
//         <Text
//           type="secondary"
//           style={{ fontSize: 13, display: "block", marginBottom: 8 }}
//         >
//           {pkg.duration}
//         </Text>
//         <Divider style={{ margin: "8px 0", borderColor: "#e8e8e8" }} />
//         <Title
//           level={2}
//           style={{
//             color: "#1677ff",
//             margin: "0 0 12px 0",
//             fontWeight: 700,
//             fontSize: 24,
//           }}
//         >
//           ${pkg.price.toFixed(2)}
//           {pkg.price > 0 && (
//             <Text type="secondary" style={{ fontSize: 13, marginLeft: 6 }}>
//               {isAd ? " / 7 days" : " / mo"}
//             </Text>
//           )}
//         </Title>
//         <List
//           dataSource={pkg.features}
//           size="small"
//           renderItem={(feature) => (
//             <List.Item style={{ padding: "6px 0", border: "none" }}>
//               <CheckCircle
//                 size={16}
//                 style={{ color: "#52c41a", marginRight: 8, flexShrink: 0 }}
//               />
//               <Text style={{ fontSize: 14, color: "#262626" }}>{feature}</Text>
//             </List.Item>
//           )}
//         />
//       </div>
//       <div style={{ marginTop: 16 }}>
//         <Button
//           type="primary"
//           block
//           size="large"
//           loading={isPurchasing}
//           disabled={
//             isPurchasing || (isActive && !apiPackages?.userPurchase?.isExpired)
//           }
//           onClick={() => openPurchaseModal(pkg)}
//           style={{
//             borderRadius: 6,
//             padding: "6px 12px",
//             fontWeight: 500,
//             fontSize: 15,
//             height: 40,
//             background:
//               isPurchasing ||
//               (isActive && !apiPackages?.userPurchase?.isExpired)
//                 ? "#d9d9d9"
//                 : "#1677ff",
//             border: "none",
//             transition: "all 0.2s ease",
//           }}
//           className="hover:scale-[1.02] hover:shadow-sm"
//         >
//           {isActive && apiPackages?.userPurchase?.isExpired
//             ? "Renew Now"
//             : "Purchase Now"}
//         </Button>
//       </div>
//       {!isAd && pkg.role && (
//         <div style={{ marginTop: 12 }}>
//           <Tag
//             color="blue"
//             style={{
//               borderRadius: 4,
//               padding: "3px 6px",
//               fontWeight: 500,
//               fontSize: 12,
//             }}
//           >
//             {pkg.role.replace(/_/g, " ")}
//           </Tag>
//         </div>
//       )}
//     </Card>
//   );

//   if (error) {
//     return (
//       <div className="sm:p-8 p-4 max-w-[1400px] mx-auto bg-gray-50">
//         <Title level={2} style={{ color: "#ff4d4f", textAlign: "center" }}>
//           Error Loading Packages
//         </Title>
//         <Paragraph style={{ textAlign: "center", color: "#595959" }}>
//           Unable to load subscription packages: {error.message}. Please try
//           again later or contact support.
//         </Paragraph>
//       </div>
//     );
//   }

//   return (
//     <div>
//       {/* Hero Section */}
//       <div
//         style={{
//           textAlign: "center",
//           marginBottom: 48,
//           padding: "32px 16px",
//           background: "linear-gradient(145deg, #f0f5ff, #e6f0ff)",
//           borderRadius: 16,
//         }}
//       >
//         <Title
//           level={2}
//           style={{ fontWeight: 800, marginBottom: 16, color: "#1a1a1a" }}
//         >
//           Grow Your Business with AksumBase
//         </Title>
//         <Paragraph
//           style={{
//             fontSize: 17,
//             color: "#4b4b4b",
//             maxWidth: 800,
//             margin: "0 auto 16px",
//             lineHeight: 1.6,
//           }}
//         >
//           Connect with millions of buyers, sellers, and renters on the largest
//           real estate network on the web. Choose a plan that suits your needs
//           and start growing today.
//         </Paragraph>
//         <Text strong style={{ fontSize: 16, color: "#1677ff" }}>
//           Select a package to get started
//         </Text>
//       </div>

//       {/* Active Subscription Section */}
//       <Row gutter={[16, 16]}>
//         <Col xs={24}>
//           <Card
//             title="Active Subscription"
//             style={{
//               backgroundColor: "#f6ffed",
//               borderRadius: 8,
//               boxShadow: "0 2px 8px rgba(0,0,0,0.08)",
//             }}
//             headStyle={{ fontSize: 16, padding: "8px 12px" }}
//             bodyStyle={{ padding: 12 }}
//           >
//             {isPlansLoading ? (
//               <Text style={{ fontSize: 12 }}>Loading...</Text>
//             ) : activeSubscription && activePackage ? (
//               <Row gutter={[12, 12]}>
//                 <Col xs={24} md={12}>
//                   <Card
//                     size="small"
//                     style={{
//                       padding: 12,
//                       borderRadius: 6,
//                       boxShadow: "0 1px 4px rgba(0,0,0,0.06)",
//                     }}
//                   >
//                     <Statistic
//                       title={activePackage.name}
//                       value={getCountdown(activeSubscription.endDate)}
//                       prefix={
//                         <CheckCircle size={16} style={{ color: "#52c41a" }} />
//                       }
//                       valueStyle={{ fontSize: 18 }}
//                       titleStyle={{ fontSize: 14 }}
//                     />
//                     <Text
//                       type="secondary"
//                       style={{ fontSize: 12, display: "block", marginTop: 4 }}
//                     >
//                       Start:{" "}
//                       {activeSubscription.startDate?.split("T")[0] || "N/A"} •
//                       Expires:{" "}
//                       {activeSubscription.endDate?.split("T")[0] || "N/A"}
//                     </Text>
//                     {/* <Text
//                       type="secondary"
//                       style={{ fontSize: 12, display: "block", marginTop: 4 }}
//                     >
//                       Amount: {activeSubscription?.currency?.toUpperCase()}{" "}
//                       {activeSubscription?.amount} • Method:{" "}
//                       {activeSubscription?.paymentMethod
//                         ?.charAt(0)
//                         ?.toUpperCase() +
//                         activeSubscription.paymentMethod?.slice(1)}{" "}
//                     </Text> */}
//                     {activeSubscription.invoiceUrl && (
//                       <Text
//                         type="secondary"
//                         style={{ fontSize: 12, display: "block", marginTop: 4 }}
//                       >
//                         <a
//                           href={activeSubscription.invoiceUrl}
//                           target="_blank"
//                           rel="noopener noreferrer"
//                         >
//                           View Invoice
//                         </a>
//                       </Text>
//                     )}
//                     {apiPackages?.userPurchase?.isExpired && (
//                       <Button
//                         type="primary"
//                         size="small"
//                         onClick={() => openRenewPurchaseModal(activePackage)}
//                         style={{ marginTop: 8 }}
//                       >
//                         Renew Subscription
//                       </Button>
//                     )}
//                   </Card>
//                 </Col>
//               </Row>
//             ) : (
//               <Text style={{ fontSize: 12 }}>
//                 No active subscriptions found.
//               </Text>
//             )}
//           </Card>
//         </Col>

//         {/* Subscription Packages Section */}
//         {showSubscriptionPackages && (
//           <Col xs={24} style={{ marginTop: 48 }}>
//             <Title
//               level={3}
//               style={{ marginBottom: 20, fontWeight: 700, color: "#1a1a1a" }}
//             >
//               Subscription Packages
//             </Title>
//             <Row gutter={[24, 24]}>
//               {isPlansLoading ? (
//                 Array(3)
//                   .fill(null)
//                   .map((_, i) => (
//                     <Col xs={24} sm={12} lg={8} key={i}>
//                       <LoadingCard />
//                     </Col>
//                   ))
//               ) : packages.length === 0 ? (
//                 <Col span={24}>
//                   <Paragraph style={{ textAlign: "center", color: "#595959" }}>
//                     No subscription packages available at the moment.
//                   </Paragraph>
//                 </Col>
//               ) : (
//                 packages.map((pkg) => (
//                   <Col xs={24} sm={12} lg={8} key={pkg.id}>
//                     {renderPackageCard(
//                       pkg,
//                       false,
//                       pkg.id === activeSubscription?.packageId
//                     )}
//                   </Col>
//                 ))
//               )}
//             </Row>
//           </Col>
//         )}

//         {/* Advertisement Packages Section */}
//         <Col xs={24} style={{ marginTop: 48 }}>
//           <Title
//             level={3}
//             style={{ marginBottom: 20, fontWeight: 700, color: "#1a1a1a" }}
//           >
//             Advertisement Packages
//           </Title>
//           <Row gutter={[24, 24]}>
//             {adPackages.map((pkg) => (
//               <Col xs={24} sm={12} lg={8} key={pkg.id}>
//                 {renderPackageCard(pkg, true)}
//               </Col>
//             ))}
//           </Row>
//         </Col>
//       </Row>

//       {/* Purchase Modal */}
//       <Modal
//         title={`Purchase ${selectedPackage?.name || ""}`}
//         open={modalVisible}
//         onOk={handleModalOk}
//         onCancel={() => {
//           setModalVisible(false);
//           form.resetFields();
//           setSelectedPackage(null);
//         }}
//         okText="Proceed to Payment"
//         cancelText="Cancel"
//         confirmLoading={isPurchasing}
//         okButtonProps={{
//           style: { borderRadius: 6, padding: "6px 12px", fontWeight: 500 },
//         }}
//         cancelButtonProps={{ style: { borderRadius: 6, padding: "6px 12px" } }}
//       >
//         <div style={{ marginBottom: 20 }}>
//           <Paragraph style={{ fontSize: 16, color: "#262626" }}>
//             Confirm your purchase of <strong>{selectedPackage?.name}</strong>{" "}
//             for <strong>${selectedPackage?.price?.toFixed(2)}</strong>
//             {selectedPackage?.type === "advertisement" ? " / 7 days" : " / mo"}.
//           </Paragraph>
//           <Paragraph style={{ fontSize: 14, color: "#595959" }}>
//             You'll be redirected to our secure payment processor to complete the
//             transaction.
//           </Paragraph>
//         </div>
//       </Modal>
//       {/* Renew Purchase modal */}
//       <Modal
//         title={`Renew ${selectedPackage?.name || ""}`}
//         open={modalRenewVisible}
//         onOk={handleRenewModalOk}
//         onCancel={() => {
//           setModalRenewVisible(false);
//           form.resetFields();
//           setSelectedPackage(null);
//         }}
//         okText="Proceed to Payment"
//         cancelText="Cancel"
//         confirmLoading={isPurchasing}
//         okButtonProps={{
//           style: { borderRadius: 6, padding: "6px 12px", fontWeight: 500 },
//         }}
//         cancelButtonProps={{ style: { borderRadius: 6, padding: "6px 12px" } }}
//       >
//         <div style={{ marginBottom: 20 }}>
//           <Paragraph style={{ fontSize: 16, color: "#262626" }}>
//             Confirm your renew purchase of{" "}
//             <strong>{selectedPackage?.name}</strong> for{" "}
//             <strong>${selectedPackage?.price?.toFixed(2)}</strong>
//           </Paragraph>
//           <Paragraph style={{ fontSize: 14, color: "#595959" }}>
//             You'll be redirected to our secure payment processor to complete the
//             transaction.
//           </Paragraph>
//         </div>
//       </Modal>
//     </div>
//   );
// };

// export default Packages;
import React, { useState, useEffect, useContext } from "react";
import {
  Button,
  Card,
  Col,
  Divider,
  Form,
  List,
  Modal,
  Row,
  Typography,
  message as antdMessage,
  Badge,
} from "antd";
import { CheckCircleOutlined, InfoCircleOutlined } from "@ant-design/icons";
import { useNavigate } from "react-router-dom";
import apiRequest from "../../../lib/apiRequest";
import { AuthContext } from "../../../context/AuthContext";

const { Title, Text, Paragraph } = Typography;

// Countdown function
const getCountdown = (endDate) => {
  if (!endDate) return "N/A";
  const now = new Date();
  const expiry = new Date(endDate);
  const diffTime = expiry - now;
  if (diffTime <= 0) return "Expired";
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  return `${diffDays} days`;
};

// Loading Card Component
const LoadingCard = () => (
  <div className="w-full h-[360px] p-4 rounded-lg bg-white border border-[#E0E0E0] animate-pulse flex flex-col justify-between">
    <div className="space-y-3">
      <div className="h-6 bg-gray-200 rounded w-3/4" />
      <div className="h-4 bg-gray-200 rounded w-1/3" />
      <div className="h-1 bg-gray-100 w-full rounded my-2" />
      <div className="h-8 bg-gray-200 rounded w-1/2" />
      <ul className="space-y-2 mt-3">
        {[...Array(3)].map((_, idx) => (
          <li key={idx} className="h-4 bg-gray-100 rounded w-5/6" />
        ))}
      </ul>
    </div>
    <div className="h-10 bg-gray-300 rounded-lg w-full mt-4" />
  </div>
);

const Packages = () => {
  const navigate = useNavigate();
  const { currentUser } = useContext(AuthContext);
  const [apiPackages, setApiPackages] = useState(null);
  const [isPlansLoading, setIsPlansLoading] = useState(false);
  const [error, setError] = useState(null);
  const [modalVisible, setModalVisible] = useState(false);
  const [modalRenewVisible, setModalRenewVisible] = useState(false);
  const [selectedPackage, setSelectedPackage] = useState(null);
  const [isPurchasing, setIsPurchasing] = useState(false);
  const [form] = Form.useForm();

  // Fetch data from /user/role-package-purchase
  useEffect(() => {
    const fetchPackagesData = async () => {
      if (!currentUser?.id) return;
      try {
        setIsPlansLoading(true);
        const res = await apiRequest.get(
          `/user/role-package-purchase?userId=${encodeURIComponent(
            currentUser.id
          )}`
        );
        if (res.data.success) {
          setApiPackages(res.data);
        } else {
          throw new Error(res.data.message || "Failed to fetch packages");
        }
      } catch (err) {
        setError(err);
        setApiPackages(null);
        console.error("Error fetching packages:", err);
      } finally {
        setIsPlansLoading(false);
      }
    };

    fetchPackagesData();
  }, [currentUser?.id]);

  // Map API packages
  const packages = Array.isArray(apiPackages?.allPackages)
    ? apiPackages.allPackages.map((pkg) => ({
        id: pkg.id,
        name: pkg.name,
        role: pkg.roleName,
        price: pkg.price,
        duration: `${pkg.durationDays} days`,
        features: Array.isArray(pkg.features) ? pkg.features : [],
        type: "subscription",
      }))
    : [];

  // Map active subscription
  const activeSubscription =
    apiPackages?.userPurchase && apiPackages?.userPurchase?.rolePackageId
      ? {
          id: apiPackages.userPurchase.id,
          packageId: apiPackages.userPurchase.rolePackageId,
          type: "subscription",
          startDate: apiPackages.userPurchase.startDate,
          endDate: apiPackages.userPurchase.endDate,
          amount: apiPackages.userPurchase.transaction?.amount,
          currency: apiPackages.userPurchase.transaction?.currency,
          paymentMethod: apiPackages.userPurchase.transaction?.method,
          transactionStatus: apiPackages.userPurchase.transaction?.status,
          invoiceUrl: apiPackages.userPurchase.transaction?.invoiceUrl,
        }
      : null;

  const activePackage = activeSubscription
    ? packages.find((pkg) => pkg.id === activeSubscription.packageId) || null
    : null;

  // Determine if subscription packages should be shown
  const showSubscriptionPackages =
    !apiPackages?.userPurchase?.isActive ||
    apiPackages?.userPurchase?.isExpired;

  // Current role
  const currentRole =
    currentUser?.role ||
    (activeSubscription && packages.length > 0
      ? packages.find((p) => p.id === activeSubscription.packageId)?.role ||
        "user"
      : "user");

  // Static advertisement packages
  const adPackages = [
    {
      id: "listing_boost",
      name: "Listing Boost",
      price: 9.99,
      duration: "7 days",
      features: [
        "Top placement in search results and maps",
        "Premium sponsored badge",
        "Enhanced listing visibility",
      ],
      type: "advertisement",
    },
    {
      id: "profile_boost",
      name: "Profile Boost",
      price: 14.99,
      duration: "7 days",
      features: [
        "Highlighted in Agent Finder",
        "Premium sponsored badge",
        "Priority profile placement",
      ],
      type: "advertisement",
    },
    {
      id: "combo_boost",
      name: "Combo Boost",
      price: 19.99,
      duration: "7 days",
      features: [
        "Combined listing and profile boost",
        "Premium sponsored badge",
        "Maximum visibility package",
      ],
      type: "advertisement",
    },
  ];

  const openRenewPurchaseModal = (pkg) => {
    if (!currentUser || !currentUser.id) {
      antdMessage.error("Please log in to make a purchase.");
      navigate("/login");
      return;
    }
    setSelectedPackage(pkg);
    setModalRenewVisible(true);
  };

  const handleRenewModalOk = async () => {
    setIsPurchasing(true);
    try {
      const formData = new FormData();
      formData.append("rolePackageId", selectedPackage.id);

      const res = await apiRequest.post(
        "/user/role-renew-purchase-intent",
        formData,
        {
          headers: { "Content-Type": "multipart/form-data" },
        }
      );

      if (res.data.success) {
        window.location.href = res.data.url;
        antdMessage.success("Redirecting to payment...");
        setModalRenewVisible(false);
        setSelectedPackage(null);
        form.resetFields();
      }
    } catch (error) {
      console.error("Purchase error:", error);
      antdMessage.error(
        error?.response?.data?.error?.toString() ||
          "Failed to complete the purchase. Please try again."
      );
    } finally {
      setIsPurchasing(false);
    }
  };

  const openPurchaseModal = (pkg) => {
    if (!currentUser || !currentUser.id) {
      antdMessage.error("Please log in to make a purchase.");
      navigate("/login");
      return;
    }
    setSelectedPackage(pkg);
    setModalVisible(true);
  };

  const handleModalOk = async () => {
    setIsPurchasing(true);
    try {
      const formData = new FormData();
      formData.append("rolePackageId", selectedPackage.id);

      const res = await apiRequest.post("/purchase-intent", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      if (res.data.success) {
        window.location.href = res.data.url;
        antdMessage.success("Redirecting to payment...");
        setModalVisible(false);
        setSelectedPackage(null);
        form.resetFields();
      }
    } catch (error) {
      console.error("Purchase error:", error);
      antdMessage.error(
        error?.response?.data?.error?.toString() ||
          "Failed to complete the purchase. Please try again."
      );
    } finally {
      setIsPurchasing(false);
    }
  };

  const renderPackageCard = (pkg, isAd = false, isActive = false) => (
    <Card
      key={pkg.id}
      hoverable={!isActive}
      bordered={true}
      style={{
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        borderRadius: "6px",
        border: "1px solid #E0E0E0",
        padding: 16,
        background: "#FFFFFF",
      }}
    >
      <div style={{ position: "relative" }}>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: 8,
          }}
        >
          <Title
            level={4}
            style={{ margin: 0, fontWeight: 600, color: "#2C3E50" }}
          >
            {pkg.name}
          </Title>
          <InfoCircleOutlined style={{ fontSize: 14, color: "#7F8C8D" }} />
        </div>
        {isActive && (
          <Badge
            status="success"
            text="Active"
            style={{
              position: "absolute",
              top: 0,
              right: 0,
              fontSize: 12,
              color: "#52C41A",
            }}
          />
        )}
        <Text
          type="secondary"
          style={{
            fontSize: 13,
            display: "block",
            marginBottom: 8,
            color: "#7F8C8D",
          }}
        >
          {pkg.duration}
        </Text>
        <Divider style={{ margin: "8px 0", borderColor: "#E0E0E0" }} />
        <Title
          level={2}
          style={{
            color: "#005EFF",
            margin: "0 0 12px 0",
            fontWeight: 700,
            fontSize: 24,
          }}
        >
          ${pkg.price.toFixed(2)}
          {pkg.price > 0 && (
            <Text
              type="secondary"
              style={{ fontSize: 13, marginLeft: 6, color: "#7F8C8D" }}
            >
              {isAd ? " / 7 days" : " / mo"}
            </Text>
          )}
        </Title>
        <List
          dataSource={pkg.features}
          size="small"
          renderItem={(feature) => (
            <List.Item style={{ padding: "6px 0", border: "none" }}>
              <CheckCircleOutlined
                style={{ color: "#52C41A", marginRight: 8, fontSize: 14 }}
              />
              <Text style={{ fontSize: 13, color: "#333333" }}>{feature}</Text>
            </List.Item>
          )}
        />
      </div>
      <div style={{ marginTop: 16 }}>
        <Button
          type="primary"
          block
          size="middle"
          loading={isPurchasing}
          disabled={
            isPurchasing || (isActive && !apiPackages?.userPurchase?.isExpired)
          }
          onClick={() => openPurchaseModal(pkg)}
          style={{
            borderRadius: 6,
            padding: "6px 12px",
            fontWeight: 500,
            fontSize: 13,
            height: 36,
            backgroundColor: "#005EFF",
            borderColor: "#005EFF",
            color: "#FFFFFF",
          }}
          className="hover:bg-[#52C41A] hover:border-[#52C41A]"
        >
          {isActive && apiPackages?.userPurchase?.isExpired
            ? "Renew Now"
            : "Purchase Now"}
        </Button>
      </div>
    </Card>
  );

  if (error) {
    return (
      <div className="py-12 max-w-6xl mx-auto">
        <Title level={2} style={{ color: "#2C3E50", textAlign: "center" }}>
          Error Loading Packages
        </Title>
        <Paragraph style={{ textAlign: "center", color: "#7F8C8D" }}>
          Unable to load subscription packages: {error.message}. Please try
          again later or contact support.
        </Paragraph>
      </div>
    );
  }

  return (
    <div className=" max-w-6xl mx-auto">
      {/* Hero Section */}
      <div
        style={{
          textAlign: "center",
          marginBottom: 32,
          padding: "32px 16px",
          background: "linear-gradient(145deg, #E6F0FA, #F0FAF0)",
          borderRadius: 6,
        }}
      >
        <Title
          level={1}
          style={{ fontWeight: 600, marginBottom: 12, color: "#2C3E50" }}
        >
          Grow Your Business with AksumBase
        </Title>
        <Paragraph
          style={{
            fontSize: 16,
            color: "#7F8C8D",
            maxWidth: 800,
            margin: "0 auto 16px",
            lineHeight: 1.6,
          }}
        >
          Connect with millions of buyers, sellers, and renters on the largest
          real estate network on the web. Choose a plan that suits your needs
          and start growing today.
        </Paragraph>
        <Text style={{ fontSize: 16, color: "#005EFF" }}>
          Select a package to get started
        </Text>
      </div>

      {/* Active Subscription Section */}
      <Row gutter={[24, 24]} justify="center">
        <Col xs={24}>
          <Card
            title="Active Subscription"
            style={{
              borderRadius: 6,
              border: "1px solid #E0E0E0",
              padding: 16,
              backgroundColor: "#FFFFFF",
            }}
            headStyle={{ fontSize: 16, color: "#2C3E50", padding: "8px 12px" }}
            bodyStyle={{ padding: 12 }}
          >
            {isPlansLoading ? (
              <Text style={{ fontSize: 13, color: "#7F8C8D" }}>Loading...</Text>
            ) : activeSubscription && activePackage ? (
              <Row gutter={[12, 12]}>
                <Col xs={24} md={12}>
                  <Card
                    style={{
                      padding: 12,
                      borderRadius: 6,
                      border: "1px solid #E0E0E0",
                    }}
                  >
                    <div style={{ display: "flex", alignItems: "center" }}>
                      <CheckCircleOutlined
                        style={{
                          color: "#52C41A",
                          marginRight: 8,
                          fontSize: 16,
                        }}
                      />
                      <Title level={5} style={{ color: "#2C3E50", margin: 0 }}>
                        {activePackage.name}
                      </Title>
                    </div>
                    <Text
                      style={{
                        fontSize: 16,
                        color: "#2C3E50",
                        display: "block",
                        marginTop: 4,
                      }}
                    >
                      {getCountdown(activeSubscription.endDate)}
                    </Text>
                    <Text
                      type="secondary"
                      style={{
                        fontSize: 13,
                        display: "block",
                        marginTop: 4,
                        color: "#7F8C8D",
                      }}
                    >
                      Start:{" "}
                      {activeSubscription.startDate?.split("T")[0] || "N/A"} •
                      Expires:{" "}
                      {activeSubscription.endDate?.split("T")[0] || "N/A"}
                    </Text>
                    {activeSubscription.invoiceUrl && (
                      <Text
                        type="secondary"
                        style={{
                          fontSize: 13,
                          display: "block",
                          marginTop: 4,
                          color: "#7F8C8D",
                        }}
                      >
                        <a
                          href={activeSubscription.invoiceUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          style={{ color: "#005EFF" }}
                        >
                          View Invoice
                        </a>
                      </Text>
                    )}
                    {apiPackages?.userPurchase?.isExpired && (
                      <Button
                        type="primary"
                        size="middle"
                        onClick={() => openRenewPurchaseModal(activePackage)}
                        style={{
                          marginTop: 8,
                          borderRadius: 6,
                          backgroundColor: "#005EFF",
                          borderColor: "#005EFF",
                          color: "#FFFFFF",
                        }}
                        className="hover:bg-[#52C41A] hover:border-[#52C41A]"
                      >
                        Renew Subscription
                      </Button>
                    )}
                  </Card>
                </Col>
              </Row>
            ) : (
              <Text style={{ fontSize: 13, color: "#7F8C8D" }}>
                No active subscriptions found.
              </Text>
            )}
          </Card>
        </Col>

        {/* Subscription Packages Section */}
        {showSubscriptionPackages && (
          <Col xs={24} style={{ marginTop: 32 }}>
            <Title
              level={2}
              style={{
                textAlign: "center",
                color: "#2C3E50",
                marginBottom: 32,
              }}
            >
              Subscription Packages
            </Title>
            <Row gutter={[16, 16]} justify="center">
              {isPlansLoading ? (
                Array(3)
                  .fill(null)
                  .map((_, i) => (
                    <Col xs={24} sm={12} lg={8} key={i}>
                      <LoadingCard />
                    </Col>
                  ))
              ) : packages.length === 0 ? (
                <Col span={24}>
                  <Paragraph style={{ textAlign: "center", color: "#7F8C8D" }}>
                    No subscription packages available at the moment.
                  </Paragraph>
                </Col>
              ) : (
                packages.map((pkg) => (
                  <Col xs={24} sm={12} lg={8} key={pkg.id}>
                    {renderPackageCard(
                      pkg,
                      false,
                      pkg.id === activeSubscription?.packageId
                    )}
                  </Col>
                ))
              )}
            </Row>
          </Col>
        )}

        {/* Advertisement Packages Section */}
        <Col xs={24} style={{ marginTop: 32 }}>
          <Title
            level={2}
            style={{ textAlign: "center", color: "#2C3E50", marginBottom: 32 }}
          >
            Advertisement Packages
          </Title>
          <Row gutter={[16, 16]} justify="center">
            {adPackages.map((pkg) => (
              <Col xs={24} sm={12} lg={8} key={pkg.id}>
                {renderPackageCard(pkg, true)}
              </Col>
            ))}
          </Row>
        </Col>
      </Row>

      {/* Purchase Modal */}
      <Modal
        title={`Purchase ${selectedPackage?.name || ""}`}
        open={modalVisible}
        onOk={handleModalOk}
        onCancel={() => {
          setModalVisible(false);
          form.resetFields();
          setSelectedPackage(null);
        }}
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
            Confirm your purchase of <strong>{selectedPackage?.name}</strong>{" "}
            for <strong>${selectedPackage?.price?.toFixed(2)}</strong>
            {selectedPackage?.type === "advertisement" ? " / 7 days" : " / mo"}.
          </Paragraph>
          <Paragraph style={{ fontSize: 13, color: "#7F8C8D" }}>
            You'll be redirected to our secure payment processor to complete the
            transaction.
          </Paragraph>
        </div>
      </Modal>

      {/* Renew Purchase Modal */}
      <Modal
        title={`Renew ${selectedPackage?.name || ""}`}
        open={modalRenewVisible}
        onOk={handleRenewModalOk}
        onCancel={() => {
          setModalRenewVisible(false);
          form.resetFields();
          setSelectedPackage(null);
        }}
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
            Confirm your renew purchase of{" "}
            <strong>{selectedPackage?.name}</strong> for{" "}
            <strong>${selectedPackage?.price?.toFixed(2)}</strong>.
          </Paragraph>
          <Paragraph style={{ fontSize: 13, color: "#7F8C8D" }}>
            You'll be redirected to our secure payment processor to complete the
            transaction.
          </Paragraph>
        </div>
      </Modal>
    </div>
  );
};

export default Packages;
