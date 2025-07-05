// // import React from "react";
// // import { CheckCircleOutlined, InfoCircleOutlined } from "@ant-design/icons";
// // import {
// //   message as antdMessage,
// //   Badge,
// //   Button,
// //   Card,
// //   Col,
// //   Divider,
// //   Form,
// //   List,
// //   Modal,
// //   Row,
// //   Tooltip,
// //   Typography,
// // } from "antd";
// // import { useContext, useEffect, useState } from "react";
// // import { Link, useNavigate } from "react-router-dom";
// // import { AuthContext } from "../../../context/AuthContext";
// // import apiRequest from "../../../lib/apiRequest";

// // const { Title, Text, Paragraph } = Typography;

// // // Loading Card Component
// // const LoadingCard = () => (
// //   <div className="w-full h-[360px] p-4 rounded-lg bg-white border border-[#E0E0E0] animate-pulse flex flex-col justify-between">
// //     <div className="space-y-3">
// //       <div className="h-6 bg-gray-200 rounded w-3/4" />
// //       <div className="h-4 bg-gray-200 rounded w-1/3" />
// //       <div className="h-1 bg-gray-100 w-full rounded my-2" />
// //       <div className="h-8 bg-gray-200 rounded w-1/2" />
// //       <ul className="space-y-2 mt-3">
// //         {[...Array(3)].map((_, idx) => (
// //           <li key={idx} className="h-4 bg-gray-100 rounded w-5/6" />
// //         ))}
// //       </ul>
// //     </div>
// //     <div className="h-10 bg-gray-300 rounded-lg w-full mt-4" />
// //   </div>
// // );

// // const Packages = () => {
// //   const navigate = useNavigate();
// //   const { currentUser } = useContext(AuthContext);
// //   const [apiPackages, setApiPackages] = useState(null);
// //   const [userPurchaseData, setUserPurchaseData] = useState(null);
// //   const [isPlansLoading, setIsPlansLoading] = useState(false);
// //   const [error, setError] = useState(null);
// //   const [modalVisible, setModalVisible] = useState(false);
// //   const [modalRenewVisible, setModalRenewVisible] = useState(false);
// //   const [selectedPackage, setSelectedPackage] = useState(null);
// //   const [isPurchasing, setIsPurchasing] = useState(false);
// //   const [form] = Form.useForm();
// //   console.log(userPurchaseData, "userPurchaseData");
// //   // Fetch data from /user/role-package-purchase
// //   useEffect(() => {
// //     const fetchPackagesData = async () => {
// //       if (!currentUser?.id) return;
// //       try {
// //         setIsPlansLoading(true);
// //         const res = await apiRequest.get(
// //           `/user/role-package-purchase?userId=${encodeURIComponent(
// //             currentUser.id
// //           )}`
// //         );
// //         if (res.data.success) {
// //           setApiPackages(res.data);
// //           setUserPurchaseData(res.data.userPurchase);
// //         } else {
// //           throw new Error(res.data.message || "Failed to fetch packages");
// //         }
// //       } catch (err) {
// //         setError(err);
// //         setApiPackages(null);
// //         console.error("Error fetching packages:", err);
// //       } finally {
// //         setIsPlansLoading(false);
// //       }
// //     };

// //     fetchPackagesData();
// //   }, [currentUser?.id]);

// //   const openRenewPurchaseModal = (pkg) => {
// //     if (!currentUser || !currentUser.id) {
// //       antdMessage.error("Please log in to make a purchase.");
// //       navigate("/login");
// //       return;
// //     }
// //     // Ensure the selectedPackage has the correct rolePackageId and price
// //     setSelectedPackage({
// //       id: pkg.rolePackageId, // Use rolePackageId from userPurchase
// //       name: pkg.rolePackage?.name || "Unknown Package",
// //       price: pkg.rolePackage?.price || 0, // Use price from rolePackage
// //     });
// //     setModalRenewVisible(true);
// //   };
// //   const handleRenewModalOk = async () => {
// //     setIsPurchasing(true);
// //     try {
// //       const formData = new FormData();
// //       formData.append("rolePackageId", selectedPackage.id);

// //       const res = await apiRequest.post(
// //         "/user/role-renew-purchase-intent",
// //         formData,
// //         {
// //           headers: { "Content-Type": "multipart/form-data" },
// //         }
// //       );

// //       if (res.data.success) {
// //         window.location.href = res.data.url;
// //         antdMessage.success("Redirecting to payment...");
// //         setModalRenewVisible(false);
// //         setSelectedPackage(null);
// //         form.resetFields();
// //       }
// //     } catch (error) {
// //       console.error("Purchase error:", error);
// //       antdMessage.error(
// //         error?.response?.data?.error?.toString() ||
// //           "Failed to complete the purchase. Please try again."
// //       );
// //     } finally {
// //       setIsPurchasing(false);
// //     }
// //   };

// //   if (error) {
// //     return (
// //       <div className="py-12 max-w-6xl mx-auto">
// //         <Title level={2} style={{ color: "#2C3E50", textAlign: "center" }}>
// //           Error Loading Packages
// //         </Title>
// //         <Paragraph style={{ textAlign: "center", color: "#7F8C8D" }}>
// //           Unable to load subscription packages: {error.message}. Please try
// //           again later or contact support.
// //         </Paragraph>
// //       </div>
// //     );
// //   }

// //   return (
// //     <div className=" max-w-6xl mx-auto">
// //       {/* Hero Section */}
// //       <div
// //         style={{
// //           textAlign: "center",
// //           marginBottom: 32,
// //           padding: "32px 16px",
// //           background: "linear-gradient(145deg, #E6F0FA, #F0FAF0)",
// //           borderRadius: 6,
// //         }}
// //       >
// //         <Title
// //           level={1}
// //           style={{ fontWeight: 600, marginBottom: 12, color: "#2C3E50" }}
// //         >
// //           Grow Your Business with AksumBase
// //         </Title>
// //         <Paragraph
// //           style={{
// //             fontSize: 16,
// //             color: "#7F8C8D",
// //             maxWidth: 800,
// //             margin: "0 auto 16px",
// //             lineHeight: 1.6,
// //           }}
// //         >
// //           Connect with millions of buyers, sellers, and renters on the largest
// //           real estate network on the web.
// //         </Paragraph>
// //       </div>

// //       {/* Active Subscription Section */}
// //       <Row gutter={[24, 24]} justify="center">
// //         <Col xs={24}>
// //           <Card
// //             title="Active Subscription"
// //             style={{
// //               borderRadius: 6,
// //               border: "1px solid #E0E0E0",
// //               padding: 16,
// //               backgroundColor: "#FFFFFF",
// //             }}
// //             headStyle={{ fontSize: 16, color: "#2C3E50", padding: "8px 12px" }}
// //             bodyStyle={{ padding: 12 }}
// //           >
// //             {isPlansLoading ? (
// //               <Text style={{ fontSize: 13, color: "#7F8C8D" }}>Loading...</Text>
// //             ) : userPurchaseData ? (
// //               // <Card
// //               //   bordered
// //               //   style={{
// //               //     height: "100%",
// //               //     borderRadius: 6,
// //               //     padding: 16,
// //               //     display: "flex",
// //               //     flexDirection: "column",
// //               //     justifyContent: "space-between",
// //               //     background: "#FFFFFF",
// //               //     border: "1px solid #E0E0E0",
// //               //   }}
// //               // >
// //               //   <div>
// //               //     {/* Header */}
// //               //     <div
// //               //       style={{
// //               //         display: "flex",
// //               //         justifyContent: "space-between",
// //               //         alignItems: "center",
// //               //       }}
// //               //     >
// //               //       <Title
// //               //         level={5}
// //               //         style={{ margin: 0, fontWeight: 600, color: "#2C3E50" }}
// //               //         className="capitalize"
// //               //       >
// //               //         {userPurchaseData?.rolePackage?.name || "No Package"}
// //               //       </Title>
// //               //       <Tooltip title="Package Info">
// //               //         <InfoCircleOutlined
// //               //           style={{ fontSize: 16, color: "#7F8C8D" }}
// //               //         />
// //               //       </Tooltip>
// //               //     </div>

// //               //     {/* Status Badge */}
// //               //     <div className="mt-1 mb-2">
// //               //       {userPurchaseData?.isActive ? (
// //               //         <Badge status="success" text="Active" />
// //               //       ) : userPurchaseData?.isExpired ? (
// //               //         <Badge status="error" text="Expired" />
// //               //       ) : (
// //               //         <Badge status="warning" text="Pending Approval" />
// //               //       )}
// //               //     </div>

// //               //     {/* Duration */}
// //               //     <Text type="secondary" style={{ fontSize: 13 }}>
// //               //       Duration: {userPurchaseData?.rolePackage?.durationDays || 0}{" "}
// //               //       Days
// //               //     </Text>

// //               //     <Divider
// //               //       style={{ margin: "12px 0", borderColor: "#E0E0E0" }}
// //               //     />

// //               //     {/* Pricing */}
// //               //     <Title
// //               //       level={3}
// //               //       style={{ color: "#005EFF", marginBottom: 12 }}
// //               //     >
// //               //       $
// //               //       {userPurchaseData?.rolePackage?.price?.toFixed(2) || "0.00"}
// //               //     </Title>

// //               //     {/* Features */}
// //               //     <List
// //               //       dataSource={userPurchaseData?.rolePackage?.features || []}
// //               //       size="small"
// //               //       renderItem={(feature) => (
// //               //         <List.Item style={{ padding: "6px 0", border: "none" }}>
// //               //           <CheckCircleOutlined
// //               //             style={{
// //               //               color: "#52C41A",
// //               //               marginRight: 8,
// //               //               fontSize: 14,
// //               //             }}
// //               //           />
// //               //           <Text style={{ fontSize: 13, color: "#333" }}>
// //               //             {feature}
// //               //           </Text>
// //               //         </List.Item>
// //               //       )}
// //               //     />
// //               //   </div>

// //               //   {/* CTA Button */}
// //               //   <div style={{ marginTop: 16 }}>
// //               //     {userPurchaseData?.isActive ? (
// //               //       <Button
// //               //         type="primary"
// //               //         block
// //               //         style={{
// //               //           height: 38,
// //               //           borderRadius: 6,
// //               //           fontWeight: 500,
// //               //           backgroundColor: "#52C41A",
// //               //           borderColor: "#52C41A",
// //               //         }}
// //               //       >
// //               //         Active Package
// //               //       </Button>
// //               //     ) : userPurchaseData?.isExpired ? (
// //               //       <Button
// //               //         type="primary"
// //               //         block
// //               //         onClick={() => openRenewPurchaseModal(userPurchaseData)}
// //               //         style={{
// //               //           height: 38,
// //               //           borderRadius: 6,
// //               //           fontWeight: 500,
// //               //           backgroundColor: "#E91E63",
// //               //           borderColor: "#E91E63",
// //               //         }}
// //               //       >
// //               //         Renew Subscription
// //               //       </Button>
// //               //     ) : (
// //               //       <Button
// //               //         block
// //               //         disabled
// //               //         style={{
// //               //           height: 38,
// //               //           borderRadius: 6,
// //               //           fontWeight: 500,
// //               //           backgroundColor: "#FFA500",
// //               //           borderColor: "#FFA500",
// //               //           color: "#fff",
// //               //         }}
// //               //       >
// //               //         Pending Approval
// //               //       </Button>
// //               //     )}
// //               //   </div>
// //               // </Card>
// //               <Card
// //                 bordered
// //                 style={{
// //                   height: "100%",
// //                   borderRadius: 6,
// //                   padding: 16,
// //                   display: "flex",
// //                   flexDirection: "column",
// //                   justifyContent: "space-between",
// //                   background: "#FFFFFF",
// //                   border: "1px solid #E0E0E0",
// //                 }}
// //               >
// //                 <div>
// //                   {/* Header */}
// //                   <div
// //                     style={{
// //                       display: "flex",
// //                       justifyContent: "space-between",
// //                       alignItems: "center",
// //                     }}
// //                   >
// //                     <Title
// //                       level={5}
// //                       style={{ margin: 0, fontWeight: 600, color: "#2C3E50" }}
// //                       className="capitalize"
// //                     >
// //                       {userPurchaseData?.rolePackage?.name || "No Package"}
// //                     </Title>
// //                     <Tooltip title="Package Info">
// //                       <InfoCircleOutlined
// //                         style={{ fontSize: 16, color: "#7F8C8D" }}
// //                       />
// //                     </Tooltip>
// //                   </div>

// //                   {/* Status Badge */}
// //                   <div className="mt-1 mb-2">
// //                     {userPurchaseData?.isActive ? (
// //                       <Badge status="success" text="Active" />
// //                     ) : userPurchaseData?.isExpired ? (
// //                       <Badge status="error" text="Expired" />
// //                     ) : (
// //                       <Badge status="warning" text="Pending Approval" />
// //                     )}
// //                   </div>

// //                   {/* Duration and Listing Limit */}
// //                   <Text type="secondary" style={{ fontSize: 13 }}>
// //                     Duration: {userPurchaseData?.durationDays || 0} Days
// //                   </Text>
// //                   <br />
// //                   <Text type="secondary" style={{ fontSize: 13 }}>
// //                     Listing Limit: {userPurchaseData?.listingLimit || 0}{" "}
// //                     Listings
// //                   </Text>

// //                   <Divider
// //                     style={{ margin: "12px 0", borderColor: "#E0E0E0" }}
// //                   />

// //                   {/* Pricing */}
// //                   <Title
// //                     level={3}
// //                     style={{ color: "#005EFF", marginBottom: 8 }}
// //                   >
// //                     Total Transaction Amount: $
// //                     {Number(userPurchaseData?.transactions[0]?.amount).toFixed(
// //                       2
// //                     ) || "0.00"}
// //                   </Title>
// //                   <Text type="secondary" style={{ fontSize: 13 }}>
// //                     Single Listing Price: $
// //                     {Number(
// //                       userPurchaseData?.rolePackage?.singleListingPrice
// //                     ).toFixed(2) || "0.00"}
// //                   </Text>
// //                   <br />
// //                   <Text type="secondary" style={{ fontSize: 13 }}>
// //                     Total Package Price: $
// //                     {Number(userPurchaseData?.rolePackage?.totalPrice).toFixed(
// //                       2
// //                     ) || "0.00"}
// //                   </Text>

// //                   {/* Features */}
// //                   <List
// //                     dataSource={userPurchaseData?.rolePackage?.features || []}
// //                     size="small"
// //                     renderItem={(feature) => (
// //                       <List.Item style={{ padding: "6px 0", border: "none" }}>
// //                         <CheckCircleOutlined
// //                           style={{
// //                             color: "#52C41A",
// //                             marginRight: 8,
// //                             fontSize: 14,
// //                           }}
// //                         />
// //                         <Text style={{ fontSize: 13, color: "#333" }}>
// //                           {feature}
// //                         </Text>
// //                       </List.Item>
// //                     )}
// //                   />
// //                 </div>

// //                 {/* CTA Button */}
// //                 <div style={{ marginTop: 16 }}>
// //                   {userPurchaseData?.isActive ? (
// //                     <Button
// //                       type="primary"
// //                       block
// //                       style={{
// //                         height: 38,
// //                         borderRadius: 6,
// //                         fontWeight: 500,
// //                         backgroundColor: "#52C41A",
// //                         borderColor: "#52C41A",
// //                       }}
// //                     >
// //                       Active Package
// //                     </Button>
// //                   ) : userPurchaseData?.isExpired ? (
// //                     <Button
// //                       type="primary"
// //                       block
// //                       onClick={() => openRenewPurchaseModal(userPurchaseData)}
// //                       style={{
// //                         height: 38,
// //                         borderRadius: 6,
// //                         fontWeight: 500,
// //                         backgroundColor: "#E91E63",
// //                         borderColor: "#E91E63",
// //                       }}
// //                     >
// //                       Renew Subscription
// //                     </Button>
// //                   ) : (
// //                     <Button
// //                       block
// //                       disabled
// //                       style={{
// //                         height: 38,
// //                         borderRadius: 6,
// //                         fontWeight: 500,
// //                         backgroundColor: "#FFA500",
// //                         borderColor: "#FFA500",
// //                         color: "#fff",
// //                       }}
// //                     >
// //                       Pending Approval
// //                     </Button>
// //                   )}
// //                 </div>
// //               </Card>
// //             ) : (
// //               <Card
// //                 style={{
// //                   margin: "0 auto",
// //                   textAlign: "center",
// //                   border: "1px solid #f0f0f0",
// //                   borderRadius: 8,
// //                   boxShadow: "0 2px 8px rgba(0, 0, 0, 0.05)",
// //                   padding: "24px",
// //                 }}
// //               >
// //                 <Text
// //                   style={{
// //                     fontSize: 14,
// //                     color: "#7F8C8D",
// //                     display: "block",
// //                     marginBottom: 16,
// //                   }}
// //                 >
// //                   No active subscriptions found.
// //                 </Text>
// //                 <Link to="/advertise">
// //                   {" "}
// //                   <Button type="primary" size="middle">
// //                     Buy Your Package
// //                   </Button>
// //                 </Link>
// //               </Card>
// //             )}
// //           </Card>
// //         </Col>
// //       </Row>

// //       {/* Renew Purchase Modal */}

// //       <Modal
// //         title={`Renew ${selectedPackage?.name || ""}`}
// //         open={modalRenewVisible}
// //         onOk={handleRenewModalOk}
// //         onCancel={() => {
// //           setModalRenewVisible(false);
// //           form.resetFields();
// //           setSelectedPackage(null);
// //         }}
// //         okText="Proceed to Payment"
// //         cancelText="Cancel"
// //         confirmLoading={isPurchasing}
// //         okButtonProps={{
// //           style: {
// //             borderRadius: 6,
// //             backgroundColor: "#005EFF",
// //             borderColor: "#005EFF",
// //             color: "#FFFFFF",
// //           },
// //         }}
// //         cancelButtonProps={{ style: { borderRadius: 6 } }}
// //       >
// //         <div style={{ marginBottom: 20 }}>
// //           <Paragraph style={{ fontSize: 16, color: "#2C3E50" }}>
// //             Confirm your renewal of <strong>{selectedPackage?.name}</strong> for{" "}
// //             <strong>${selectedPackage?.price?.toFixed(2)}</strong>.
// //           </Paragraph>
// //           <Paragraph style={{ fontSize: 13, color: "#7F8C8D" }}>
// //             You'll be redirected to our secure payment processor to complete the
// //             transaction.
// //           </Paragraph>
// //         </div>
// //       </Modal>
// //     </div>
// //   );
// // };

// // export default Packages;

// import React, { useContext, useEffect, useState } from "react";
// import { Link, useNavigate } from "react-router-dom";
// import { CheckCircleOutlined, InfoCircleOutlined } from "@ant-design/icons";
// import {
//   message as antdMessage,
//   Badge,
//   Button,
//   Card,
//   Col,
//   Divider,
//   Form,
//   List,
//   Modal,
//   Row,
//   Tooltip,
//   Typography,
//   Select,
// } from "antd";
// import { AuthContext } from "../../../context/AuthContext";
// import apiRequest from "../../../lib/apiRequest";

// const { Title, Text, Paragraph } = Typography;
// const { Option } = Select;

// // Loading Card Component
// const LoadingCard = () => (
//   <div className="w-full h-[360px] p-4 rounded-lg bg-white border border-[#E0E0E0] animate-pulse flex flex-col justify-between">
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
//   const [userPurchaseData, setUserPurchaseData] = useState(null);
//   const [isPlansLoading, setIsPlansLoading] = useState(false);
//   const [error, setError] = useState(null);
//   const [modalRenewVisible, setModalRenewVisible] = useState(false);
//   const [selectedPackage, setSelectedPackage] = useState(null);
//   const [isPurchasing, setIsPurchasing] = useState(false);
//   const [selectedDays, setSelectedDays] = useState(30);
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
//           setUserPurchaseData(res.data.userPurchase);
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

//   const openRenewPurchaseModal = (pkg) => {
//     if (!currentUser || !currentUser.id) {
//       antdMessage.error("Please log in to make a purchase.");
//       navigate("/login");
//       return;
//     }
//     setSelectedPackage({
//       id: pkg.rolePackageId,
//       name: pkg.rolePackage?.name || "Unknown Package",
//       singleListingPrice: pkg.rolePackage?.singleListingPrice || 0,
//       listingLimit: pkg.rolePackage?.listingLimit || 0,
//     });
//     setSelectedDays(30);
//     setModalRenewVisible(true);
//   };

//   const handleRenewModalOk = async () => {
//     setIsPurchasing(true);
//     try {
//       const adjustedListingLimit =
//         selectedPackage.listingLimit * (selectedDays / 30);
//       const totalPrice =
//         selectedPackage.singleListingPrice * adjustedListingLimit;

//       const formData = new FormData();
//       formData.append("rolePackageId", selectedPackage.id);
//       formData.append("durationDays", selectedDays);
//       // formData.append("userId", currentUser.id);
//       // formData.append("totalPrice", totalPrice.toFixed(2));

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
//         setModalRenewVisible(false);
//         setSelectedPackage(null);
//         setSelectedDays(30);
//         form.resetFields();
//       } else {
//         throw new Error(res.data.message || "Failed to initiate renewal");
//       }
//     } catch (error) {
//       console.error("Renewal error:", error);
//       antdMessage.error(
//         error?.response?.data?.error?.toString() ||
//           "Failed to complete the renewal. Please try again."
//       );
//     } finally {
//       setIsPurchasing(false);
//     }
//   };

//   if (error) {
//     return (
//       <div className="py-12 max-w-6xl mx-auto">
//         <Title level={2} style={{ color: "#2C3E50", textAlign: "center" }}>
//           Error Loading Packages
//         </Title>
//         <Paragraph style={{ textAlign: "center", color: "#7F8C8D" }}>
//           Unable to load subscription packages: {error.message}. Please try
//           again later or contact support.
//         </Paragraph>
//       </div>
//     );
//   }

//   return (
//     <div className="max-w-6xl mx-auto">
//       {/* Hero Section */}
//       <div
//         style={{
//           textAlign: "center",
//           marginBottom: 32,
//           padding: "32px 16px",
//           background: "linear-gradient(145deg, #E6F0FA, #F0FAF0)",
//           borderRadius: 6,
//         }}
//       >
//         <Title
//           level={1}
//           style={{ fontWeight: 600, marginBottom: 12, color: "#2C3E50" }}
//         >
//           Grow Your Business with AksumBase
//         </Title>
//         <Paragraph
//           style={{
//             fontSize: 16,
//             color: "#7F8C8D",
//             maxWidth: 800,
//             margin: "0 auto 16px",
//             lineHeight: 1.6,
//           }}
//         >
//           Connect with millions of buyers, sellers, and renters on the largest
//           real estate network on the web.
//         </Paragraph>
//       </div>

//       {/* Active Subscription Section */}
//       <Row gutter={[24, 24]} justify="center">
//         <Col xs={24}>
//           <Card
//             title="Active Subscription"
//             style={{
//               borderRadius: 6,
//               border: "1px solid #E0E0E0",
//               padding: 16,
//               backgroundColor: "#FFFFFF",
//             }}
//             headStyle={{ fontSize: 16, color: "#2C3E50", padding: "8px 12px" }}
//             bodyStyle={{ padding: 12 }}
//           >
//             {isPlansLoading ? (
//               <Text style={{ fontSize: 13, color: "#7F8C8D" }}>Loading...</Text>
//             ) : userPurchaseData ? (
//               <Card
//                 bordered
//                 style={{
//                   height: "100%",
//                   borderRadius: 6,
//                   padding: 16,
//                   display: "flex",
//                   flexDirection: "column",
//                   justifyContent: "space-between",
//                   background: "#FFFFFF",
//                   border: "1px solid #E0E0E0",
//                 }}
//               >
//                 <div>
//                   <div
//                     style={{
//                       display: "flex",
//                       justifyContent: "space-between",
//                       alignItems: "center",
//                     }}
//                   >
//                     <Title
//                       level={5}
//                       style={{ margin: 0, fontWeight: 600, color: "#2C3E50" }}
//                       className="capitalize"
//                     >
//                       {userPurchaseData?.rolePackage?.name || "No Package"}
//                     </Title>
//                     <Tooltip title="Package Info">
//                       <InfoCircleOutlined
//                         style={{ fontSize: 16, color: "#7F8C8D" }}
//                       />
//                     </Tooltip>
//                   </div>
//                   <div className="mt-1 mb-2">
//                     {userPurchaseData?.isActive ? (
//                       <Badge status="success" text="Active" />
//                     ) : userPurchaseData?.isExpired ? (
//                       <Badge status="error" text="Expired" />
//                     ) : (
//                       <Badge status="warning" text="Pending Approval" />
//                     )}
//                   </div>
//                   <Text type="secondary" style={{ fontSize: 13 }}>
//                     Duration: {userPurchaseData?.durationDays || 0} Days
//                   </Text>
//                   <br />
//                   <Text type="secondary" style={{ fontSize: 13 }}>
//                     Listing Limit: {userPurchaseData?.listingLimit || 0}{" "}
//                     Listings
//                   </Text>
//                   <Divider
//                     style={{ margin: "12px 0", borderColor: "#E0E0E0" }}
//                   />
//                   <Title
//                     level={3}
//                     style={{ color: "#005EFF", marginBottom: 8 }}
//                   >
//                     Total Transaction Amount: $
//                     {Number(
//                       userPurchaseData?.transactions?.[0]?.amount
//                     ).toFixed(2) || "0.00"}
//                   </Title>
//                   <Text type="secondary" style={{ fontSize: 13 }}>
//                     Single Listing Price: $
//                     {Number(
//                       userPurchaseData?.rolePackage?.singleListingPrice
//                     ).toFixed(2) || "0.00"}
//                   </Text>
//                   <br />
//                   <Text type="secondary" style={{ fontSize: 13 }}>
//                     Total Package Price: $
//                     {Number(userPurchaseData?.rolePackage?.totalPrice).toFixed(
//                       2
//                     ) || "0.00"}
//                   </Text>
//                   <List
//                     dataSource={userPurchaseData?.rolePackage?.features || []}
//                     size="small"
//                     renderItem={(feature) => (
//                       <List.Item style={{ padding: "6px 0", border: "none" }}>
//                         <CheckCircleOutlined
//                           style={{
//                             color: "#52C41A",
//                             marginRight: 8,
//                             fontSize: 14,
//                           }}
//                         />
//                         <Text style={{ fontSize: 13, color: "#333" }}>
//                           {feature}
//                         </Text>
//                       </List.Item>
//                     )}
//                   />
//                 </div>
//                 <div style={{ marginTop: 16 }}>
//                   {userPurchaseData?.isActive ? (
//                     <Button
//                       type="primary"
//                       block
//                       style={{
//                         height: 38,
//                         borderRadius: 6,
//                         fontWeight: 500,
//                         backgroundColor: "#52C41A",
//                         borderColor: "#52C41A",
//                       }}
//                     >
//                       Active Package
//                     </Button>
//                   ) : userPurchaseData?.isExpired ? (
//                     <Button
//                       type="primary"
//                       block
//                       onClick={() => openRenewPurchaseModal(userPurchaseData)}
//                       style={{
//                         height: 38,
//                         borderRadius: 6,
//                         fontWeight: 500,
//                         backgroundColor: "#E91E63",
//                         borderColor: "#E91E63",
//                       }}
//                     >
//                       Renew Subscription
//                     </Button>
//                   ) : (
//                     <Button
//                       block
//                       disabled
//                       style={{
//                         height: 38,
//                         borderRadius: 6,
//                         fontWeight: 500,
//                         backgroundColor: "#FFA500",
//                         borderColor: "#FFA500",
//                         color: "#fff",
//                       }}
//                     >
//                       Pending Approval
//                     </Button>
//                   )}
//                 </div>
//               </Card>
//             ) : (
//               <Card
//                 style={{
//                   margin: "0 auto",
//                   textAlign: "center",
//                   border: "1px solid #f0f0f0",
//                   borderRadius: 8,
//                   boxShadow: "0 2px 8px rgba(0, 0, 0, 0.05)",
//                   padding: "24px",
//                 }}
//               >
//                 <Text
//                   style={{
//                     fontSize: 14,
//                     color: "#7F8C8D",
//                     display: "block",
//                     marginBottom: 16,
//                   }}
//                 >
//                   No active subscriptions found.
//                 </Text>
//                 <Link to="/advertise">
//                   <Button type="primary" size="middle">
//                     Buy Your Package
//                   </Button>
//                 </Link>
//               </Card>
//             )}
//           </Card>
//         </Col>
//       </Row>

//       {/* Renew Purchase Modal */}
//       <Modal
//         title={`Renew ${selectedPackage?.name || ""}`}
//         open={modalRenewVisible}
//         onOk={handleRenewModalOk}
//         onCancel={() => {
//           setModalRenewVisible(false);
//           setSelectedPackage(null);
//           setSelectedDays(30);
//           form.resetFields();
//         }}
//         okText="Proceed to Payment"
//         cancelText="Cancel"
//         confirmLoading={isPurchasing}
//         okButtonProps={{
//           style: {
//             borderRadius: 6,
//             backgroundColor: "#005EFF",
//             borderColor: "#005EFF",
//             color: "#FFFFFF",
//           },
//         }}
//         cancelButtonProps={{ style: { borderRadius: 6 } }}
//       >
//         <div style={{ marginBottom: 20 }}>
//           <Form form={form}>
//             <Form.Item label="Select Duration" style={{ marginBottom: 16 }}>
//               <Select
//                 value={selectedDays}
//                 onChange={(value) => setSelectedDays(value)}
//                 style={{ width: "100%" }}
//                 size="large"
//               >
//                 {[30, 60, 90, 120, 150, 180].map((days) => (
//                   <Option key={days} value={days}>
//                     {days} Days
//                   </Option>
//                 ))}
//               </Select>
//             </Form.Item>
//           </Form>
//           {selectedPackage && (
//             <Paragraph style={{ fontSize: 16, color: "#2C3E50" }}>
//               Confirm your renewal of <strong>{selectedPackage.name}</strong>{" "}
//               for <strong>{selectedDays} days</strong> with{" "}
//               <strong>
//                 {selectedPackage.listingLimit * (selectedDays / 30)} listings
//               </strong>{" "}
//               at{" "}
//               <strong>
//                 $
//                 {(
//                   selectedPackage.singleListingPrice *
//                   (selectedPackage.listingLimit * (selectedDays / 30))
//                 ).toFixed(2)}
//               </strong>
//               .
//             </Paragraph>
//           )}
//           <Paragraph style={{ fontSize: 13, color: "#7F8C8D" }}>
//             You'll be redirected to our secure payment processor to complete the
//             transaction.
//           </Paragraph>
//         </div>
//       </Modal>
//     </div>
//   );
// };

// export default Packages;
import React, { useContext, useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { CheckCircleOutlined, InfoCircleOutlined } from "@ant-design/icons";
import {
  message as antdMessage,
  Badge,
  Button,
  Card,
  Col,
  Divider,
  Form,
  List,
  Modal,
  Row,
  Tooltip,
  Typography,
  Select,
  Table,
} from "antd";
import { AuthContext } from "../../../context/AuthContext";
import apiRequest from "../../../lib/apiRequest";

const { Title, Text, Paragraph } = Typography;
const { Option } = Select;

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
  const [userPurchaseData, setUserPurchaseData] = useState(null);
  const [isPlansLoading, setIsPlansLoading] = useState(false);
  const [error, setError] = useState(null);
  const [modalRenewVisible, setModalRenewVisible] = useState(false);
  const [selectedPackage, setSelectedPackage] = useState(null);
  const [isPurchasing, setIsPurchasing] = useState(false);
  const [selectedDays, setSelectedDays] = useState(30);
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
          setUserPurchaseData(res.data.userPurchase);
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

  const openRenewPurchaseModal = (pkg) => {
    if (!currentUser || !currentUser.id) {
      antdMessage.error("Please log in to make a purchase.");
      navigate("/login");
      return;
    }
    setSelectedPackage({
      id: pkg.rolePackageId,
      name: pkg.rolePackage?.name || "Unknown Package",
      singleListingPrice: pkg.rolePackage?.singleListingPrice || 0,
      listingLimit: pkg.rolePackage?.listingLimit || 0,
    });
    setSelectedDays(30);
    setModalRenewVisible(true);
  };

  const handleRenewModalOk = async () => {
    setIsPurchasing(true);
    try {
      const adjustedListingLimit =
        selectedPackage.listingLimit * (selectedDays / 30);
      const totalPrice =
        selectedPackage.singleListingPrice * adjustedListingLimit;

      const formData = new FormData();
      formData.append("rolePackageId", selectedPackage.id);
      formData.append("durationDays", selectedDays);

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
        setSelectedDays(30);
        form.resetFields();
      } else {
        throw new Error(res.data.message || "Failed to initiate renewal");
      }
    } catch (error) {
      console.error("Renewal error:", error);
      antdMessage.error(
        error?.response?.data?.error?.toString() ||
          "Failed to complete the renewal. Please try again."
      );
    } finally {
      setIsPurchasing(false);
    }
  };

  // Columns for the transactions table
  const transactionColumns = [
    {
      title: "Transaction ID",
      dataIndex: "id",
      key: "id",
      ellipsis: true,
      render: (id) => (
        <span style={{ fontSize: 13, color: "#333" }}>{id || "-"}</span>
      ),
    },
    {
      title: "Amount",
      dataIndex: "amount",
      key: "amount",
      render: (amount) => (
        <span style={{ fontSize: 13, color: "#333" }}>
          {amount ? `$${Number(amount).toFixed(2)}` : "-"}
        </span>
      ),
    },
    {
      title: "Currency",
      dataIndex: "currency",
      key: "currency",
      render: (currency) => (
        <span style={{ fontSize: 13, color: "#333" }}>
          {currency?.toUpperCase() || "-"}
        </span>
      ),
    },
    {
      title: "Method",
      dataIndex: "method",
      key: "method",
      render: (method) => (
        <span style={{ fontSize: 13, color: "#333" }}>
          {method ? method.charAt(0).toUpperCase() + method.slice(1) : "-"}
        </span>
      ),
    },
    {
      title: "Status",
      dataIndex: "status",
      key: "status",
      render: (status) => (
        <span
          style={{
            fontSize: 12,
            fontWeight: 500,
            padding: "2px 8px",
            borderRadius: 999,
            backgroundColor: status === "paid" ? "#52C41A10" : "#E91E6310",
            color: status === "paid" ? "#52C41A" : "#E91E63",
          }}
        >
          {status ? status.charAt(0).toUpperCase() + status.slice(1) : "-"}
        </span>
      ),
    },
    {
      title: "Invoice",
      dataIndex: "invoiceUrl",
      key: "invoiceUrl",
      render: (invoiceUrl) =>
        invoiceUrl ? (
          <Link
            to={invoiceUrl}
            target="_blank"
            rel="noreferrer"
            style={{ fontSize: 13, color: "#005EFF" }}
          >
            View Invoice
          </Link>
        ) : (
          <span style={{ fontSize: 13, color: "#333" }}>-</span>
        ),
    },
    {
      title: "Created At",
      dataIndex: "createdAt",
      key: "createdAt",
      render: (createdAt) => (
        <span style={{ fontSize: 13, color: "#333" }}>
          {createdAt ? new Date(createdAt).toLocaleString() : "-"}
        </span>
      ),
    },
  ];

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
    <div className="max-w-6xl mx-auto">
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
          real estate network on the web.
        </Paragraph>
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
              <LoadingCard />
            ) : userPurchaseData ? (
              <Card
                bordered
                style={{
                  height: "100%",
                  borderRadius: 6,
                  padding: 16,
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  background: "#FFFFFF",
                  border: "1px solid #E0E0E0",
                }}
              >
                <div>
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                    }}
                  >
                    <Title
                      level={5}
                      style={{ margin: 0, fontWeight: 600, color: "#2C3E50" }}
                      className="capitalize"
                    >
                      {userPurchaseData?.rolePackage?.name || "No Package"}
                    </Title>
                    <Tooltip title="Package Info">
                      <InfoCircleOutlined
                        style={{ fontSize: 16, color: "#7F8C8D" }}
                      />
                    </Tooltip>
                  </div>
                  <div className="mt-1 mb-2">
                    {userPurchaseData?.isActive ? (
                      <Badge status="success" text="Active" />
                    ) : userPurchaseData?.isExpired ? (
                      <Badge status="error" text="Expired" />
                    ) : (
                      <Badge status="warning" text="Pending Approval" />
                    )}
                  </div>
                  <Text type="secondary" style={{ fontSize: 13 }}>
                    Duration: {userPurchaseData?.durationDays || 0} Days
                  </Text>
                  <br />
                  <Text type="secondary" style={{ fontSize: 13 }}>
                    Listing Limit: {userPurchaseData?.listingLimit || 0}{" "}
                    Listings
                  </Text>
                  <Divider
                    style={{ margin: "12px 0", borderColor: "#E0E0E0" }}
                  />
                  <div className="mb-4">
                    <Title
                      level={5}
                      style={{ color: "#2C3E50", marginBottom: 8 }}
                    >
                      Transactions
                    </Title>
                    <Table
                      columns={transactionColumns}
                      dataSource={userPurchaseData?.transactions || []}
                      rowKey={(transaction) => transaction.id}
                      pagination={false}
                      size="small"
                      bordered
                      style={{ borderColor: "#E0E0E0" }}
                      scroll={{ x: 600 }}
                    />
                  </div>
                  <Text type="secondary" style={{ fontSize: 13 }}>
                    Single Listing Price: $
                    {Number(
                      userPurchaseData?.rolePackage?.singleListingPrice
                    ).toFixed(2) || "0.00"}
                  </Text>
                  <br />
                  <Text type="secondary" style={{ fontSize: 13 }}>
                    Total Package Price: $
                    {Number(userPurchaseData?.rolePackage?.totalPrice).toFixed(
                      2
                    ) || "0.00"}
                  </Text>
                  <List
                    dataSource={userPurchaseData?.rolePackage?.features || []}
                    size="small"
                    renderItem={(feature) => (
                      <List.Item style={{ padding: "6px 0", border: "none" }}>
                        <CheckCircleOutlined
                          style={{
                            color: "#52C41A",
                            marginRight: 8,
                            fontSize: 14,
                          }}
                        />
                        <Text style={{ fontSize: 13, color: "#333" }}>
                          {feature}
                        </Text>
                      </List.Item>
                    )}
                  />
                </div>
                <div style={{ marginTop: 16 }}>
                  {userPurchaseData?.isActive ? (
                    <Button
                      type="primary"
                      block
                      style={{
                        height: 38,
                        borderRadius: 6,
                        fontWeight: 500,
                        backgroundColor: "#52C41A",
                        borderColor: "#52C41A",
                      }}
                    >
                      Active Package
                    </Button>
                  ) : userPurchaseData?.isExpired ? (
                    <Button
                      type="primary"
                      block
                      onClick={() => openRenewPurchaseModal(userPurchaseData)}
                      style={{
                        height: 38,
                        borderRadius: 6,
                        fontWeight: 500,
                        backgroundColor: "#E91E63",
                        borderColor: "#E91E63",
                      }}
                    >
                      Renew Subscription
                    </Button>
                  ) : (
                    <Button
                      block
                      disabled
                      style={{
                        height: 38,
                        borderRadius: 6,
                        fontWeight: 500,
                        backgroundColor: "#FFA500",
                        borderColor: "#FFA500",
                        color: "#fff",
                      }}
                    >
                      Pending Approval
                    </Button>
                  )}
                </div>
              </Card>
            ) : (
              <Card
                style={{
                  margin: "0 auto",
                  textAlign: "center",
                  border: "1px solid #f0f0f0",
                  borderRadius: 8,
                  boxShadow: "0 2px 8px rgba(0, 0, 0, 0.05)",
                  padding: "24px",
                }}
              >
                <Text
                  style={{
                    fontSize: 14,
                    color: "#7F8C8D",
                    display: "block",
                    marginBottom: 16,
                  }}
                >
                  No active subscriptions found.
                </Text>
                <Link to="/advertise">
                  <Button type="primary" size="middle">
                    Buy Your Package
                  </Button>
                </Link>
              </Card>
            )}
          </Card>
        </Col>
      </Row>

      {/* Renew Purchase Modal */}
      <Modal
        title={`Renew ${selectedPackage?.name || ""}`}
        open={modalRenewVisible}
        onOk={handleRenewModalOk}
        onCancel={() => {
          setModalRenewVisible(false);
          setSelectedPackage(null);
          setSelectedDays(30);
          form.resetFields();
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
          <Form form={form}>
            <Form.Item label="Select Duration" style={{ marginBottom: 16 }}>
              <Select
                value={selectedDays}
                onChange={(value) => setSelectedDays(value)}
                style={{ width: "100%" }}
                size="large"
              >
                {[30, 60, 90, 120, 150, 180].map((days) => (
                  <Option key={days} value={days}>
                    {days} Days
                  </Option>
                ))}
              </Select>
            </Form.Item>
          </Form>
          {selectedPackage && (
            <Paragraph style={{ fontSize: 16, color: "#2C3E50" }}>
              Confirm your renewal of <strong>{selectedPackage.name}</strong>{" "}
              for <strong>{selectedDays} days</strong> with{" "}
              <strong>
                {selectedPackage.listingLimit * (selectedDays / 30)} listings
              </strong>{" "}
              at{" "}
              <strong>
                $
                {(
                  selectedPackage.singleListingPrice *
                  (selectedPackage.listingLimit * (selectedDays / 30))
                ).toFixed(2)}
              </strong>
              .
            </Paragraph>
          )}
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
