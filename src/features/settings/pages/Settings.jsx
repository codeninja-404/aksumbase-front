// // // import {
// // //   DevicePhoneMobileIcon,
// // //   GlobeAltIcon,
// // // } from "@heroicons/react/24/outline";
// // // import {
// // //   Alert,
// // //   Avatar,
// // //   Badge,
// // //   Button,
// // //   Card,
// // //   Col,
// // //   Descriptions,
// // //   Form,
// // //   Input,
// // //   List,
// // //   message,
// // //   Modal,
// // //   Row,
// // //   Skeleton,
// // //   Space,
// // //   Statistic,
// // //   Switch,
// // //   Table,
// // //   Tabs,
// // //   Tag,
// // //   Timeline,
// // //   Typography,
// // // } from "antd";
// // // import {
// // //   BarChart,
// // //   Bell,
// // //   CheckCircle,
// // //   CreditCard,
// // //   DollarSign,
// // //   Edit,
// // //   Home,
// // //   PauseCircle,
// // //   PlayCircle,
// // //   Rocket,
// // //   Shield,
// // //   Trash2,
// // //   User,
// // // } from "lucide-react";
// // // import { useContext, useEffect, useState } from "react";
// // // import { toast } from "react-hot-toast";
// // // import UploadWidget from "../../../components/uploadWidget/UploadWidget";
// // // import { AuthContext } from "../../../context/AuthContext";
// // // import { apiRequest } from "../../../lib/apiRequest";
// // // import handlePurchasePackage from "../../../shared/hooks/handlePurchasePackage";
// // // import useGetRolePack from "../../../shared/hooks/useGetRolePack";
// // // import ChangePassword from "../ChangePassword";
// // // import GoogleTranslate2 from "./GoogleTranslate2";

// // // const { Title, Text } = Typography;

// // // const Settings = () => {
// // //   const { currentUser, updateUser } = useContext(AuthContext);
// // //   const [activeTab, setActiveTab] = useState("profile");
// // //   const [showCancelModal, setShowCancelModal] = useState(false);
// // //   const [showActionModal, setShowActionModal] = useState(false);
// // //   const [twoFactorEnabled, setTwoFactorEnabled] = useState(
// // //     currentUser?.isTwoFactorEnabled
// // //   );
// // //   const [selectedPlan, setSelectedPlan] = useState(null);
// // //   const [selectedProperty, setSelectedProperty] = useState(null);
// // //   const [actionType, setActionType] = useState("");
// // //   const [form] = Form.useForm();
// // //   const { packages, isLoading: isPlansLoading } = useGetRolePack();

// // //   // Profile states
// // //   const [isEditing, setIsEditing] = useState(false);
// // //   const [loading, setLoading] = useState(false);
// // //   const [error, setError] = useState("");
// // //   const [avatar, setAvatar] = useState([]);
// // //   const [previewUrl, setPreviewUrl] = useState(currentUser?.avatar || "");

// // //   // Properties states
// // //   const [activeProperties, setActiveProperties] = useState([
// // //     {
// // //       id: "1",
// // //       title: "Luxury Villa",
// // //       price: 1250000,
// // //       status: "active",
// // //       boosted: false,
// // //       advertised: false,
// // //     },
// // //     {
// // //       id: "2",
// // //       title: "Downtown Apartment",
// // //       price: 450000,
// // //       status: "active",
// // //       boosted: false,
// // //       advertised: false,
// // //     },
// // //     {
// // //       id: "3",
// // //       title: "Beachfront Condo",
// // //       price: 780000,
// // //       status: "active",
// // //       boosted: false,
// // //       advertised: false,
// // //     },
// // //     {
// // //       id: "4",
// // //       title: "Suburban House",
// // //       price: 600000,
// // //       status: "active",
// // //       boosted: false,
// // //       advertised: false,
// // //     },
// // //     {
// // //       id: "5",
// // //       title: "City Loft",
// // //       price: 400000,
// // //       status: "active",
// // //       boosted: false,
// // //       advertised: false,
// // //     },
// // //   ]);
// // //   const [soldProperties, setSoldProperties] = useState([
// // //     {
// // //       id: "s1",
// // //       title: "Lake Cottage",
// // //       price: 350000,
// // //       status: "sold",
// // //       saleDate: "2025-03-10",
// // //     },
// // //     {
// // //       id: "s2",
// // //       title: "Mountain Cabin",
// // //       price: 280000,
// // //       status: "sold",
// // //       saleDate: "2025-02-15",
// // //     },
// // //     {
// // //       id: "s3",
// // //       title: "Urban Studio",
// // //       price: 320000,
// // //       status: "sold",
// // //       saleDate: "2025-01-20",
// // //     },
// // //   ]);
// // //   const [activeSearch, setActiveSearch] = useState("");
// // //   const [soldSearch, setSoldSearch] = useState("");
// // //   const [activePage, setActivePage] = useState(1);
// // //   const [soldPage, setSoldPage] = useState(1);
// // //   const itemsPerPage = 5;

// // //   const adPackages = [
// // //     {
// // //       id: "listing_boost",
// // //       name: "Listing Boost",
// // //       price: 9.99,
// // //       duration: "7 days",
// // //       features: ["Top of search and maps", "Sponsored badge"],
// // //       type: "advertisement",
// // //     },
// // //     {
// // //       id: "profile_boost",
// // //       name: "Profile Boost",
// // //       price: 14.99,
// // //       duration: "7 days",
// // //       features: ["Highlighted in Agent Finder", "Sponsored badge"],
// // //       type: "advertisement",
// // //     },
// // //     {
// // //       id: "combo_boost",
// // //       name: "Combo Boost",
// // //       price: 19.99,
// // //       duration: "7 days",
// // //       features: ["Listing and profile boost", "Sponsored badge"],
// // //       type: "advertisement",
// // //     },
// // //   ];

// // //   const boughtPackages = [
// // //     {
// // //       id: "p1",
// // //       packageId: "homeowner_plus",
// // //       type: "subscription",
// // //       purchaseDate: "2025-05-15",
// // //       status: "active",
// // //       expiry: "2025-06-27",
// // //     },
// // //     {
// // //       id: "p2",
// // //       packageId: "listing_boost",
// // //       type: "advertisement",
// // //       purchaseDate: "2025-06-10",
// // //       status: "active",
// // //       expiry: "2025-06-19",
// // //     },
// // //     {
// // //       id: "p3",
// // //       packageId: "agent_pro",
// // //       type: "subscription",
// // //       purchaseDate: "2025-04-01",
// // //       status: "expired",
// // //       expiry: "2025-05-01",
// // //     },
// // //     {
// // //       id: "p4",
// // //       packageId: "profile_boost",
// // //       type: "advertisement",
// // //       purchaseDate: "2025-05-20",
// // //       status: "paused",
// // //       expiry: "2025-05-27",
// // //     },
// // //     {
// // //       id: "p5",
// // //       packageId: "basic_user",
// // //       type: "subscription",
// // //       purchaseDate: "2025-03-01",
// // //       status: "expired",
// // //       expiry: null,
// // //     },
// // //   ];

// // //   // Static statistics
// // //   const statistics = {
// // //     sellCounts: { totalSold: 5, activeListings: 5, boostedProperties: 0 },
// // //     financial: {
// // //       totalRevenue: 2500000,
// // //       averageSalePrice: 500000,
// // //       pendingPayments: 150000,
// // //     },
// // //     sellDetails: [
// // //       {
// // //         id: "s1",
// // //         title: "Suburban House",
// // //         salePrice: 600000,
// // //         date: "2025-05-15",
// // //       },
// // //       { id: "s2", title: "City Loft", salePrice: 400000, date: "2025-04-20" },
// // //       {
// // //         id: "s3",
// // //         title: "Lake Cottage",
// // //         salePrice: 350000,
// // //         date: "2025-03-10",
// // //       },
// // //     ],
// // //   };

// // //   // Mock active packages
// // //   const activeSubscription =
// // //     currentUser?.activeSubscription ||
// // //     boughtPackages.find(
// // //       (p) => p.status === "active" && p.type === "subscription"
// // //     ) ||
// // //     null;
// // //   const activeAdvertisement =
// // //     currentUser?.activeAdvertisement ||
// // //     boughtPackages.find(
// // //       (p) => p.status === "active" && p.type === "advertisement"
// // //     ) ||
// // //     null;
// // //   const currentRole =
// // //     currentUser?.role ||
// // //     (activeSubscription
// // //       ? packages.find((p) => p.id === activeSubscription.packageId)?.role
// // //       : "user");

// // //   // Mock countdown
// // //   const getCountdown = (expiry) => {
// // //     if (!expiry) return "N/A";
// // //     const now = new Date();
// // //     const expiryDate = new Date(expiry);
// // //     const diff = expiryDate - now;
// // //     if (diff <= 0) return "Expired";
// // //     const days = Math.floor(diff / (1000 * 60 * 60 * 24));
// // //     const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
// // //     const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
// // //     return `${days}d ${hours}h ${minutes}m`;
// // //   };

// // //   // Profile effects
// // //   useEffect(() => {
// // //     if (avatar.length > 0) {
// // //       setPreviewUrl(avatar[0]);
// // //     }
// // //   }, [avatar]);

// // //   // Profile handlers
// // //   const handleProfileUpdate = async (values) => {
// // //     setLoading(true);
// // //     setError("");

// // //     try {
// // //       if (!currentUser?.id) {
// // //         setError("User information not found.");
// // //         return;
// // //       }

// // //       const formDataToSend = new FormData();
// // //       formDataToSend.append("phone", values.phone || "");
// // //       formDataToSend.append("bio", values.bio || "");
// // //       formDataToSend.append("username", currentUser.username || "");
// // //       formDataToSend.append("email", currentUser.email || "");
// // //       if (avatar.length > 0) {
// // //         formDataToSend.append("avatar", avatar[0]);
// // //       }

// // //       const res = await apiRequest.put(
// // //         `/authentication/update-profile`,
// // //         formDataToSend,
// // //         {
// // //           headers: { "Content-Type": "multipart/form-data" },
// // //         }
// // //       );

// // //       if (res.data.success) {
// // //         const updatedUserData = {
// // //           ...currentUser,
// // //           ...res.data.data,
// // //           phone: values.phone,
// // //           bio: values.bio,
// // //           avatar: avatar[0] || currentUser.avatar,
// // //         };
// // //         updateUser(updatedUserData);
// // //         localStorage.setItem("user", JSON.stringify(updatedUserData));
// // //         setIsEditing(false);
// // //         toast.success("Profile updated!");
// // //       } else {
// // //         setError(res.data.message || "Failed to update profile");
// // //       }
// // //     } catch (err) {
// // //       setError(err.response?.data?.message || "Failed to update profile");
// // //     } finally {
// // //       setLoading(false);
// // //     }
// // //   };

// // //   const handleTwoFactorEnabled = async (checked) => {
// // //     try {
// // //       if (checked) {
// // //         // User is turning ON 2FA
// // //         await apiRequest.post("/authentication/setup-2fa");
// // //         message.success("Two-Factor Authentication enabled.");
// // //       } else {
// // //         // User is turning OFF 2FA
// // //         await apiRequest.post("/authentication/remove-2fa");
// // //         message.success("Two-Factor Authentication disabled.");
// // //       }
// // //       setTwoFactorEnabled(checked);
// // //     } catch (error) {
// // //       console.error("2FA toggle error:", error);
// // //       message.error("Failed to update Two-Factor Authentication setting.");
// // //     }
// // //   };

// // //   // // Package handlers
// // //   // const handlePurchasePackage = (packageId, type) => {
// // //   //   const existingActive =
// // //   //     type === "subscription" ? activeSubscription : activeAdvertisement;
// // //   //   if (
// // //   //     existingActive?.packageId === packageId &&
// // //   //     existingActive?.status === "active"
// // //   //   ) {
// // //   //     toast.error("This package is already active.");
// // //   //     return;
// // //   //   }
// // //   //   setIsPlansLoading(true);
// // //   //   setTimeout(() => {
// // //   //     const pkg =
// // //   //       type === "subscription"
// // //   //         ? packages.find((p) => p.id === packageId)
// // //   //         : adPackages.find((p) => p.id === packageId);
// // //   //     const expiryDays = pkg.duration.includes("30") ? 30 : 7;
// // //   //     const newPackage = {
// // //   //       id: `p${Date.now()}`,
// // //   //       packageId,
// // //   //       type,
// // //   //       purchaseDate: new Date().toISOString().split("T")[0],
// // //   //       status: "active",
// // //   //       expiry: new Date(Date.now() + expiryDays * 24 * 60 * 60 * 1000)
// // //   //         .toISOString()
// // //   //         .split("T")[0],
// // //   //     };
// // //   //     boughtPackages.push(newPackage);
// // //   //     const updatedUser = {
// // //   //       ...currentUser,
// // //   //       [type === "subscription"
// // //   //         ? "activeSubscription"
// // //   //         : "activeAdvertisement"]: newPackage,
// // //   //       role: type === "subscription" ? pkg.role : currentRole,
// // //   //     };
// // //   //     updateUser(updatedUser);
// // //   //     toast.success(`Activated ${pkg.name}!`);
// // //   //     setIsPlansLoading(false);
// // //   //   }, 1000);
// // //   // };

// // //   const handlePausePackage = (packageId) => {
// // //     setTimeout(() => {
// // //       const pkg = boughtPackages.find((p) => p.id === packageId);
// // //       pkg.status = "paused";
// // //       if (activeSubscription?.id === packageId) {
// // //         updateUser({ ...currentUser, activeSubscription: null, role: "user" });
// // //       } else if (activeAdvertisement?.id === packageId) {
// // //         updateUser({ ...currentUser, activeAdvertisement: null });
// // //       }
// // //       toast.success("Package paused!");
// // //     }, 1000);
// // //   };

// // //   const handleRestartPackage = (packageId) => {
// // //     setTimeout(() => {
// // //       const pkg = boughtPackages.find((p) => p.id === packageId);
// // //       pkg.status = "active";
// // //       const type = pkg.type;
// // //       const pkgDetails =
// // //         type === "subscription"
// // //           ? packages.find((p) => p.id === pkg.packageId)
// // //           : adPackages.find((p) => p.id === pkg.packageId);
// // //       const newPackage = {
// // //         ...pkg,
// // //         expiry: new Date(
// // //           Date.now() + (type === "subscription" ? 30 : 7) * 24 * 60 * 60 * 1000
// // //         )
// // //           .toISOString()
// // //           .split("T")[0],
// // //       };
// // //       const updatedUser = {
// // //         ...currentUser,
// // //         [type === "subscription"
// // //           ? "activeSubscription"
// // //           : "activeAdvertisement"]: newPackage,
// // //         role: type === "subscription" ? pkgDetails.role : currentRole,
// // //       };
// // //       updateUser(updatedUser);
// // //       toast.success("Package restarted!");
// // //     }, 1000);
// // //   };

// // //   const handleCancelSubscription = () => {
// // //     setTimeout(() => {
// // //       const pkg = boughtPackages.find((p) => p.id === selectedPlan);
// // //       pkg.status = "expired";
// // //       if (activeSubscription?.id === selectedPlan) {
// // //         updateUser({ ...currentUser, activeSubscription: null, role: "user" });
// // //       } else if (activeAdvertisement?.id === selectedPlan) {
// // //         updateUser({ ...currentUser, activeAdvertisement: null });
// // //       }
// // //       toast.success("Package canceled!");
// // //       setShowCancelModal(false);
// // //     }, 1000);
// // //   };

// // //   // Property handlers
// // //   const handlePropertyAction = (propertyId, action) => {
// // //     const property = activeProperties.find((p) => p.id === propertyId);
// // //     if (property.status === "sold" && action !== "view") {
// // //       toast.error("Cannot modify a sold property.");
// // //       return;
// // //     }

// // //     const activeBoosts = activeProperties.filter((p) => p.boosted).length;
// // //     const activeAds = activeProperties.filter((p) => p.advertised).length;

// // //     if (action === "boost" && currentRole === "user") {
// // //       toast.error("Boosting requires a Homeowner Plus or Agent Pro package.");
// // //       return;
// // //     }
// // //     if (
// // //       action === "boost" &&
// // //       currentRole === "homeowner_plus" &&
// // //       activeBoosts >= 1
// // //     ) {
// // //       toast.error("Homeowner Plus allows only one active boost.");
// // //       return;
// // //     }
// // //     if (action === "advertise" && currentRole === "user") {
// // //       toast.error(
// // //         "Advertising requires a Homeowner Plus or Agent Pro package."
// // //       );
// // //       return;
// // //     }
// // //     if (
// // //       action === "advertise" &&
// // //       currentRole === "homeowner_plus" &&
// // //       activeAds >= 1
// // //     ) {
// // //       toast.error("Homeowner Plus allows only one active advertisement.");
// // //       return;
// // //     }

// // //     if (action === "stopBoost" || action === "sold") {
// // //       setSelectedProperty(propertyId);
// // //       setActionType(action);
// // //       setShowActionModal(true);
// // //     } else {
// // //       setTimeout(() => {
// // //         setActiveProperties((prev) =>
// // //           prev.map((p) =>
// // //             p.id === propertyId
// // //               ? {
// // //                   ...p,
// // //                   boosted: action === "boost" ? true : p.boosted,
// // //                   advertised: action === "advertise" ? true : p.advertised,
// // //                 }
// // //               : p
// // //           )
// // //         );
// // //         toast.success(
// // //           action === "boost" ? "Property boosted!" : "Advertisement started!"
// // //         );
// // //       }, 1000);
// // //     }
// // //   };

// // //   const confirmPropertyAction = () => {
// // //     setTimeout(() => {
// // //       if (actionType === "sold") {
// // //         const property = activeProperties.find(
// // //           (p) => p.id === selectedProperty
// // //         );
// // //         setActiveProperties((prev) =>
// // //           prev.filter((p) => p.id !== selectedProperty)
// // //         );
// // //         setSoldProperties((prev) => [
// // //           ...prev,
// // //           {
// // //             ...property,
// // //             status: "sold",
// // //             saleDate: new Date().toISOString().split("T")[0],
// // //           },
// // //         ]);
// // //         toast.success("Property marked as sold!");
// // //       } else {
// // //         setActiveProperties((prev) =>
// // //           prev.map((p) =>
// // //             p.id === selectedProperty ? { ...p, boosted: false } : p
// // //           )
// // //         );
// // //         toast.success("Boost stopped!");
// // //       }
// // //       setShowActionModal(false);
// // //     }, 1000);
// // //   };

// // //   // Pagination and search
// // //   const filteredActiveProperties = activeProperties.filter((p) =>
// // //     p.title.toLowerCase().includes(activeSearch.toLowerCase())
// // //   );
// // //   const filteredSoldProperties = soldProperties.filter((p) =>
// // //     p.title.toLowerCase().includes(soldSearch.toLowerCase())
// // //   );

// // //   console.log(currentUser);

// // //   // Table columns
// // //   const activePropertiesColumns = [
// // //     {
// // //       title: "Title",
// // //       dataIndex: "title",
// // //       key: "title",
// // //     },
// // //     {
// // //       title: "Price",
// // //       dataIndex: "price",
// // //       key: "price",
// // //       render: (price) => `$${price.toLocaleString()}`,
// // //     },
// // //     {
// // //       title: "Status",
// // //       dataIndex: "status",
// // //       key: "status",
// // //       render: (_, record) => (
// // //         <Tag
// // //           color={
// // //             record.boosted ? "green" : record.advertised ? "blue" : "default"
// // //           }
// // //         >
// // //           {record.boosted
// // //             ? "Boosted"
// // //             : record.advertised
// // //             ? "Advertised"
// // //             : "Active"}
// // //         </Tag>
// // //       ),
// // //     },
// // //     {
// // //       title: "Actions",
// // //       key: "actions",
// // //       render: (_, record) => (
// // //         <Space size="small" wrap>
// // //           <Button
// // //             size="small"
// // //             type={record.boosted ? "default" : "primary"}
// // //             onClick={() =>
// // //               handlePropertyAction(
// // //                 record.id,
// // //                 record.boosted ? "stopBoost" : "boost"
// // //               )
// // //             }
// // //             disabled={
// // //               record.status === "sold" ||
// // //               isPlansLoading ||
// // //               (currentRole === "user" && !record.boosted)
// // //             }
// // //             icon={
// // //               record.boosted ? <PauseCircle size={14} /> : <Rocket size={14} />
// // //             }
// // //           >
// // //             {record.boosted ? "Stop Boost" : "Boost"}
// // //           </Button>
// // //           <Button
// // //             size="small"
// // //             type={record.advertised ? "default" : "primary"}
// // //             onClick={() => handlePropertyAction(record.id, "advertise")}
// // //             disabled={
// // //               record.status === "sold" ||
// // //               record.advertised ||
// // //               isPlansLoading ||
// // //               currentRole === "user"
// // //             }
// // //             icon={<DollarSign size={14} />}
// // //           >
// // //             {record.advertised ? "Advertised" : "Advertise"}
// // //           </Button>
// // //           <Button
// // //             size="small"
// // //             onClick={() => handlePropertyAction(record.id, "sold")}
// // //             disabled={record.status === "sold" || isPlansLoading}
// // //             icon={<CheckCircle size={14} />}
// // //           >
// // //             Mark Sold
// // //           </Button>
// // //         </Space>
// // //       ),
// // //     },
// // //   ];

// // //   const soldPropertiesColumns = [
// // //     {
// // //       title: "Title",
// // //       dataIndex: "title",
// // //       key: "title",
// // //     },
// // //     {
// // //       title: "Price",
// // //       dataIndex: "price",
// // //       key: "price",
// // //       render: (price) => `$${price.toLocaleString()}`,
// // //     },
// // //     {
// // //       title: "Sale Date",
// // //       dataIndex: "saleDate",
// // //       key: "saleDate",
// // //     },
// // //   ];

// // //   const boughtPackagesColumns = [
// // //     {
// // //       title: "Package",
// // //       dataIndex: "packageId",
// // //       key: "packageId",
// // //       render: (packageId) => {
// // //         const pkg =
// // //           packages.find((p) => p.id === packageId) ||
// // //           adPackages.find((p) => p.id === packageId);
// // //         return pkg?.name || packageId;
// // //       },
// // //     },
// // //     {
// // //       title: "Type",
// // //       dataIndex: "type",
// // //       key: "type",
// // //       render: (type) => type.charAt(0).toUpperCase() + type.slice(1),
// // //     },
// // //     {
// // //       title: "Purchase Date",
// // //       dataIndex: "purchaseDate",
// // //       key: "purchaseDate",
// // //     },
// // //     {
// // //       title: "Status",
// // //       dataIndex: "status",
// // //       key: "status",
// // //       render: (status) => {
// // //         const color =
// // //           status === "active"
// // //             ? "green"
// // //             : status === "paused"
// // //             ? "orange"
// // //             : "default";
// // //         return (
// // //           <Tag color={color}>
// // //             {status.charAt(0).toUpperCase() + status.slice(1)}
// // //           </Tag>
// // //         );
// // //       },
// // //     },
// // //     {
// // //       title: "Actions",
// // //       key: "actions",
// // //       render: (_, record) => (
// // //         <Space size="small">
// // //           {record.status === "active" && (
// // //             <Button
// // //               size="small"
// // //               onClick={() => handlePausePackage(record.id)}
// // //               disabled={isPlansLoading}
// // //               icon={<PauseCircle size={14} />}
// // //             >
// // //               Pause
// // //             </Button>
// // //           )}
// // //           {record.status === "paused" && (
// // //             <Button
// // //               size="small"
// // //               type="primary"
// // //               onClick={() => handleRestartPackage(record.id)}
// // //               disabled={isPlansLoading}
// // //               icon={<PlayCircle size={14} />}
// // //             >
// // //               Restart
// // //             </Button>
// // //           )}
// // //           {(record.status === "active" || record.status === "paused") && (
// // //             <Button
// // //               size="small"
// // //               danger
// // //               onClick={() => {
// // //                 setSelectedPlan(record.id);
// // //                 setShowCancelModal(true);
// // //               }}
// // //               disabled={isPlansLoading}
// // //               icon={<Trash2 size={14} />}
// // //             >
// // //               Cancel
// // //             </Button>
// // //           )}
// // //         </Space>
// // //       ),
// // //     },
// // //   ];

// // //   const renderProfileTab = () => (
// // //     <Row gutter={[24, 24]}>
// // //       <Col xs={24}>
// // //         <Card>
// // //           <Row gutter={[16, 16]} align="middle">
// // //             <Col xs={24} sm={6} md={4}>
// // //               <Avatar size={80} src={previewUrl} icon={<User size={32} />} />
// // //             </Col>
// // //             <Col xs={24} sm={12} md={16}>
// // //               <Title level={3} style={{ margin: 0, color: "#1e498c" }}>
// // //                 {currentUser?.username ||
// // //                   currentUser?.email?.split("@")[0] ||
// // //                   "Guest User"}
// // //               </Title>
// // //               <Text type="secondary">{currentUser?.email}</Text>
// // //             </Col>
// // //             <Col xs={24} sm={6} md={4}>
// // //               <Button
// // //                 type="primary"
// // //                 icon={<Edit size={16} />}
// // //                 onClick={() => setIsEditing(!isEditing)}
// // //                 block
// // //               >
// // //                 {isEditing ? "Cancel" : "Edit Profile"}
// // //               </Button>
// // //             </Col>
// // //           </Row>
// // //         </Card>
// // //       </Col>

// // //       <Col xs={24}>
// // //         <Card title="Profile Information">
// // //           {isEditing ? (
// // //             <Form
// // //               form={form}
// // //               layout="vertical"
// // //               onFinish={handleProfileUpdate}
// // //               initialValues={{
// // //                 username:
// // //                   currentUser?.username ||
// // //                   currentUser?.email?.split("@")[0] ||
// // //                   "Guest User",
// // //                 email: currentUser?.email,
// // //                 phone: currentUser?.phone || "",
// // //                 bio: currentUser?.bio || "",
// // //               }}
// // //             >
// // //               <Row gutter={[16, 16]}>
// // //                 <Col xs={24} md={12}>
// // //                   <Space
// // //                     direction="vertical"
// // //                     size="middle"
// // //                     style={{ width: "100%" }}
// // //                   >
// // //                     <div>
// // //                       <Text strong>Profile Picture</Text>
// // //                       <div style={{ marginTop: 8 }}>
// // //                         <UploadWidget
// // //                           uwConfig={{
// // //                             multiple: false,
// // //                             cloudName: "johuruljoy",
// // //                             uploadPreset: "aksumbase_estate",
// // //                             folder: "avatars",
// // //                           }}
// // //                           setState={setAvatar}
// // //                         />
// // //                         <Text type="secondary" style={{ fontSize: 12 }}>
// // //                           JPG, PNG or GIF (max. 2MB)
// // //                         </Text>
// // //                       </div>
// // //                     </div>
// // //                   </Space>
// // //                 </Col>
// // //                 <Col xs={24} md={12}>
// // //                   <Row gutter={[16, 16]}>
// // //                     <Col xs={24} sm={12}>
// // //                       <Form.Item label="Username" name="username">
// // //                         <Input disabled />
// // //                       </Form.Item>
// // //                     </Col>
// // //                     <Col xs={24} sm={12}>
// // //                       <Form.Item label="Email" name="email">
// // //                         <Input disabled />
// // //                       </Form.Item>
// // //                     </Col>
// // //                     <Col xs={24} sm={12}>
// // //                       <Form.Item label="Phone" name="phone">
// // //                         <Input />
// // //                       </Form.Item>
// // //                     </Col>
// // //                     <Col xs={24}>
// // //                       <Form.Item label="Bio" name="bio">
// // //                         <Input.TextArea rows={3} />
// // //                       </Form.Item>
// // //                     </Col>
// // //                   </Row>
// // //                 </Col>
// // //               </Row>

// // //               {error && (
// // //                 <Alert
// // //                   message={error}
// // //                   type="error"
// // //                   style={{ marginBottom: 16 }}
// // //                 />
// // //               )}

// // //               <Form.Item>
// // //                 <Button
// // //                   type="primary"
// // //                   htmlType="submit"
// // //                   loading={loading}
// // //                   size="large"
// // //                 >
// // //                   Save Changes
// // //                 </Button>
// // //               </Form.Item>
// // //             </Form>
// // //           ) : (
// // //             <Descriptions column={{ xs: 1, sm: 2 }} bordered>
// // //               <Descriptions.Item label="Username">
// // //                 {currentUser?.username ||
// // //                   currentUser?.email?.split("@")[0] ||
// // //                   "Guest User"}
// // //               </Descriptions.Item>
// // //               <Descriptions.Item label="Email">
// // //                 {currentUser?.email}
// // //               </Descriptions.Item>
// // //               <Descriptions.Item label="Phone">
// // //                 {currentUser?.phone || "Not provided"}
// // //               </Descriptions.Item>
// // //               <Descriptions.Item label="Bio">
// // //                 {currentUser?.bio || "Not provided"}
// // //               </Descriptions.Item>
// // //             </Descriptions>
// // //           )}
// // //         </Card>
// // //       </Col>

// // //       <Col xs={24}>
// // //         <Card title="Recent Activity">
// // //           <Timeline>
// // //             <Timeline.Item color="blue" dot={<Home size={16} />}>
// // //               <Text strong>Viewed Property</Text>
// // //               <br />
// // //               <Text type="secondary">3 days ago</Text>
// // //             </Timeline.Item>
// // //             <Timeline.Item color="green" dot={<CheckCircle size={16} />}>
// // //               <Text strong>Saved Property</Text>
// // //               <br />
// // //               <Text type="secondary">1 week ago</Text>
// // //             </Timeline.Item>
// // //             <Timeline.Item color="orange" dot={<Edit size={16} />}>
// // //               <Text strong>Listed Property</Text>
// // //               <br />
// // //               <Text type="secondary">10 days ago</Text>
// // //             </Timeline.Item>
// // //           </Timeline>
// // //         </Card>
// // //       </Col>
// // //     </Row>
// // //   );

// // //   const renderSecurityTab = () => (
// // //     <Card title="Security Settings">
// // //       <List
// // //         itemLayout="horizontal"
// // //         dataSource={[
// // //           {
// // //             title: "Two-Factor Authentication",
// // //             description: "Add an extra layer of security to your account",
// // //             action: (
// // //               <Switch
// // //                 checked={twoFactorEnabled}
// // //                 onChange={(checked) => handleTwoFactorEnabled(checked)}
// // //               />
// // //             ),
// // //           },
// // //           {
// // //             title: "Change Password",
// // //             description: "Update your password regularly",
// // //             action: <ChangePassword />,
// // //           },
// // //         ]}
// // //         renderItem={(item) => (
// // //           <List.Item actions={[item.action]}>
// // //             <List.Item.Meta title={item.title} description={item.description} />
// // //           </List.Item>
// // //         )}
// // //       />
// // //     </Card>
// // //   );

// // //   const renderNotificationsTab = () => (
// // //     <Card title="Notification Preferences">
// // //       <List
// // //         itemLayout="horizontal"
// // //         dataSource={[
// // //           {
// // //             title: "Email Notifications",
// // //             description: "Receive updates about your account",
// // //             action: <Switch defaultChecked />,
// // //           },
// // //           {
// // //             title: "Push Notifications",
// // //             description: "Receive notifications on your devices",
// // //             action: <Switch />,
// // //           },
// // //         ]}
// // //         renderItem={(item) => (
// // //           <List.Item actions={[item.action]}>
// // //             <List.Item.Meta title={item.title} description={item.description} />
// // //           </List.Item>
// // //         )}
// // //       />
// // //     </Card>
// // //   );

// // //   const renderLanguageTab = () => (
// // //     <Card title="Language Settings">
// // //       <GoogleTranslate2 />
// // //     </Card>
// // //   );

// // //   const renderDevicesTab = () => (
// // //     <Card title="Connected Devices">
// // //       <List
// // //         itemLayout="horizontal"
// // //         dataSource={[
// // //           {
// // //             title: "Current Device",
// // //             description: "Windows PC - Chrome Browser",
// // //             status: "active",
// // //           },
// // //           {
// // //             title: "iPhone 13",
// // //             description: "Last active 2 days ago",
// // //             status: "inactive",
// // //           },
// // //         ]}
// // //         renderItem={(item, index) => (
// // //           <List.Item
// // //             key={index}
// // //             actions={[
// // //               item.status === "active" ? (
// // //                 <Badge status="success" text="Active" />
// // //               ) : (
// // //                 <Button type="link" danger>
// // //                   Remove
// // //                 </Button>
// // //               ),
// // //             ]}
// // //           >
// // //             <List.Item.Meta title={item.title} description={item.description} />
// // //           </List.Item>
// // //         )}
// // //       />
// // //     </Card>
// // //   );

// // //   const renderPackagesTab = () => (
// // //     <Row gutter={[24, 24]}>
// // //       {/* Active Packages */}
// // //       {(activeSubscription || activeAdvertisement) && (
// // //         <Col xs={24}>
// // //           <Card title="Active Packages" style={{ backgroundColor: "#f6ffed" }}>
// // //             <Row gutter={[16, 16]}>
// // //               {activeSubscription && (
// // //                 <Col xs={24} md={12}>
// // //                   <Card size="small">
// // //                     <Statistic
// // //                       title={
// // //                         packages.find(
// // //                           (p) => p.id === activeSubscription.packageId
// // //                         )?.name
// // //                       }
// // //                       value={getCountdown(activeSubscription.expiry)}
// // //                       prefix={
// // //                         <CheckCircle size={20} style={{ color: "#52c41a" }} />
// // //                       }
// // //                     />
// // //                     <Text type="secondary">
// // //                       Subscription • Expires: {activeSubscription.expiry}
// // //                     </Text>
// // //                   </Card>
// // //                 </Col>
// // //               )}
// // //               {activeAdvertisement && (
// // //                 <Col xs={24} md={12}>
// // //                   <Card size="small">
// // //                     <Statistic
// // //                       title={
// // //                         adPackages.find(
// // //                           (p) => p.id === activeAdvertisement.packageId
// // //                         )?.name
// // //                       }
// // //                       value={getCountdown(activeAdvertisement.expiry)}
// // //                       prefix={<Rocket size={20} style={{ color: "#1890ff" }} />}
// // //                     />
// // //                     <Text type="secondary">
// // //                       Advertisement • Expires: {activeAdvertisement.expiry}
// // //                     </Text>
// // //                   </Card>
// // //                 </Col>
// // //               )}
// // //             </Row>
// // //           </Card>
// // //         </Col>
// // //       )}

// // //       {/* Purchased Packages */}
// // //       <Col xs={24}>
// // //         <Card title="Purchased Packages">
// // //           <Table
// // //             columns={boughtPackagesColumns}
// // //             dataSource={boughtPackages}
// // //             rowKey="id"
// // //             pagination={false}
// // //             scroll={{ x: 800 }}
// // //           />
// // //         </Card>
// // //       </Col>

// // //       {/* Subscription Packages */}
// // //       <Col xs={24}>
// // //         <Card title="Subscription Packages">
// // //           {isPlansLoading ? (
// // //             <Row gutter={[16, 16]}>
// // //               {Array(3)
// // //                 .fill(0)
// // //                 .map((_, i) => (
// // //                   <Col xs={24} sm={12} lg={8} key={i}>
// // //                     <Skeleton active />
// // //                   </Col>
// // //                 ))}
// // //             </Row>
// // //           ) : (
// // //             <Row gutter={[16, 16]}>
// // //               {packages.map((pkg) => (
// // //                 <Col xs={24} sm={12} lg={8} key={pkg.id}>
// // //                   <Card
// // //                     hoverable
// // //                     actions={[
// // //                       <Button
// // //                         key="purchase"
// // //                         type="primary"
// // //                         onClick={() =>
// // //                           handlePurchasePackage(pkg.id, currentUser)
// // //                         }
// // //                         disabled={
// // //                           (activeSubscription?.packageId === pkg.id &&
// // //                             activeSubscription?.status === "active") ||
// // //                           isPlansLoading
// // //                         }
// // //                         loading={isPlansLoading}
// // //                         block
// // //                       >
// // //                         {activeSubscription?.packageId === pkg.id &&
// // //                         activeSubscription?.status === "active"
// // //                           ? "Active"
// // //                           : "Purchase"}
// // //                       </Button>,
// // //                     ]}
// // //                   >
// // //                     <div style={{ position: "relative" }}>
// // //                       <Title level={4}>{pkg.name}</Title>
// // //                       {activeSubscription?.packageId === pkg.id &&
// // //                         activeSubscription?.status === "active" && (
// // //                           <Badge
// // //                             status="success"
// // //                             text="Active"
// // //                             style={{ position: "absolute", top: 0, right: 0 }}
// // //                           />
// // //                         )}
// // //                     </div>
// // //                     <Title
// // //                       level={2}
// // //                       style={{ color: "#1e498c", margin: "16px 0" }}
// // //                     >
// // //                       ${pkg.price.toFixed(2)}
// // //                       {pkg.price > 0 && (
// // //                         <Text type="secondary" style={{ fontSize: 14 }}>
// // //                           /mo
// // //                         </Text>
// // //                       )}
// // //                     </Title>
// // //                     <Text type="secondary">{pkg.duration}</Text>
// // //                     <List
// // //                       size="small"
// // //                       dataSource={pkg.features}
// // //                       renderItem={(feature) => (
// // //                         <List.Item>
// // //                           <CheckCircle
// // //                             size={16}
// // //                             style={{ color: "#52c41a", marginRight: 8 }}
// // //                           />
// // //                           {feature}
// // //                         </List.Item>
// // //                       )}
// // //                     />
// // //                   </Card>
// // //                 </Col>
// // //               ))}
// // //             </Row>
// // //           )}
// // //         </Card>
// // //       </Col>

// // //       {/* Advertisement Packages */}
// // //       <Col xs={24}>
// // //         <Card title="Advertisement Packages">
// // //           <Row gutter={[16, 16]}>
// // //             {adPackages.map((pkg) => (
// // //               <Col xs={24} sm={12} lg={8} key={pkg.id}>
// // //                 <Card
// // //                   hoverable
// // //                   actions={[
// // //                     <Button
// // //                       key="purchase"
// // //                       type="primary"
// // //                       onClick={() =>
// // //                         handlePurchasePackage(pkg.id, "advertisement")
// // //                       }
// // //                       disabled={
// // //                         (activeAdvertisement?.packageId === pkg.id &&
// // //                           activeAdvertisement?.status === "active") ||
// // //                         isPlansLoading
// // //                       }
// // //                       loading={isPlansLoading}
// // //                       block
// // //                     >
// // //                       {activeAdvertisement?.packageId === pkg.id &&
// // //                       activeAdvertisement?.status === "active"
// // //                         ? "Active"
// // //                         : "Purchase"}
// // //                     </Button>,
// // //                   ]}
// // //                 >
// // //                   <div style={{ position: "relative" }}>
// // //                     <Title level={4}>{pkg.name}</Title>
// // //                     {activeAdvertisement?.packageId === pkg.id &&
// // //                       activeAdvertisement?.status === "active" && (
// // //                         <Badge
// // //                           status="success"
// // //                           text="Active"
// // //                           style={{ position: "absolute", top: 0, right: 0 }}
// // //                         />
// // //                       )}
// // //                   </div>
// // //                   <Title
// // //                     level={2}
// // //                     style={{ color: "#1e498c", margin: "16px 0" }}
// // //                   >
// // //                     ${pkg.price.toFixed(2)}
// // //                   </Title>
// // //                   <Text type="secondary">{pkg.duration}</Text>
// // //                   <List
// // //                     size="small"
// // //                     dataSource={pkg.features}
// // //                     renderItem={(feature) => (
// // //                       <List.Item>
// // //                         <CheckCircle
// // //                           size={16}
// // //                           style={{ color: "#52c41a", marginRight: 8 }}
// // //                         />
// // //                         {feature}
// // //                       </List.Item>
// // //                     )}
// // //                   />
// // //                 </Card>
// // //               </Col>
// // //             ))}
// // //           </Row>
// // //         </Card>
// // //       </Col>
// // //     </Row>
// // //   );

// // //   const renderPropertiesTab = () => (
// // //     <Row gutter={[24, 24]}>
// // //       {/* Active Properties */}
// // //       <Col xs={24}>
// // //         <Card
// // //           title="Active Listings"
// // //           extra={
// // //             <Input.Search
// // //               placeholder="Search properties..."
// // //               value={activeSearch}
// // //               onChange={(e) => {
// // //                 setActiveSearch(e.target.value);
// // //                 setActivePage(1);
// // //               }}
// // //               style={{ width: 200 }}
// // //             />
// // //           }
// // //         >
// // //           {isPlansLoading ? (
// // //             <Skeleton active />
// // //           ) : (
// // //             <Table
// // //               columns={activePropertiesColumns}
// // //               dataSource={filteredActiveProperties}
// // //               rowKey="id"
// // //               pagination={{
// // //                 current: activePage,
// // //                 pageSize: itemsPerPage,
// // //                 total: filteredActiveProperties.length,
// // //                 onChange: setActivePage,
// // //                 showSizeChanger: false,
// // //               }}
// // //               scroll={{ x: 800 }}
// // //             />
// // //           )}
// // //         </Card>
// // //       </Col>

// // //       {/* Sold Properties */}
// // //       <Col xs={24}>
// // //         <Card
// // //           title="Sold Properties"
// // //           extra={
// // //             <Input.Search
// // //               placeholder="Search sold properties..."
// // //               value={soldSearch}
// // //               onChange={(e) => {
// // //                 setSoldSearch(e.target.value);
// // //                 setSoldPage(1);
// // //               }}
// // //               style={{ width: 200 }}
// // //             />
// // //           }
// // //         >
// // //           {isPlansLoading ? (
// // //             <Skeleton active />
// // //           ) : (
// // //             <Table
// // //               columns={soldPropertiesColumns}
// // //               dataSource={filteredSoldProperties}
// // //               rowKey="id"
// // //               pagination={{
// // //                 current: soldPage,
// // //                 pageSize: itemsPerPage,
// // //                 total: filteredSoldProperties.length,
// // //                 onChange: setSoldPage,
// // //                 showSizeChanger: false,
// // //               }}
// // //               scroll={{ x: 800 }}
// // //             />
// // //           )}
// // //         </Card>
// // //       </Col>
// // //     </Row>
// // //   );

// // //   const renderStatisticsTab = () => (
// // //     <Row gutter={[24, 24]}>
// // //       {/* Sale Counts */}
// // //       <Col xs={24}>
// // //         <Card title="Sale Counts">
// // //           <Row gutter={[16, 16]}>
// // //             <Col xs={24} sm={8}>
// // //               <Statistic
// // //                 title="Total Sold"
// // //                 value={statistics.sellCounts.totalSold}
// // //                 valueStyle={{ color: "#52c41a" }}
// // //                 prefix={<CheckCircle size={20} />}
// // //               />
// // //             </Col>
// // //             <Col xs={24} sm={8}>
// // //               <Statistic
// // //                 title="Active Listings"
// // //                 value={statistics.sellCounts.activeListings}
// // //                 valueStyle={{ color: "#1890ff" }}
// // //                 prefix={<Home size={20} />}
// // //               />
// // //             </Col>
// // //             <Col xs={24} sm={8}>
// // //               <Statistic
// // //                 title="Boosted Properties"
// // //                 value={statistics.sellCounts.boostedProperties}
// // //                 valueStyle={{ color: "#722ed1" }}
// // //                 prefix={<Rocket size={20} />}
// // //               />
// // //             </Col>
// // //           </Row>
// // //         </Card>
// // //       </Col>

// // //       {/* Financial Statistics */}
// // //       <Col xs={24}>
// // //         <Card title="Financial Statistics">
// // //           <Row gutter={[16, 16]}>
// // //             <Col xs={24} sm={8}>
// // //               <Statistic
// // //                 title="Total Revenue"
// // //                 value={statistics.financial.totalRevenue}
// // //                 precision={0}
// // //                 valueStyle={{ color: "#52c41a" }}
// // //                 prefix="$"
// // //               />
// // //             </Col>
// // //             <Col xs={24} sm={8}>
// // //               <Statistic
// // //                 title="Average Sale Price"
// // //                 value={statistics.financial.averageSalePrice}
// // //                 precision={0}
// // //                 valueStyle={{ color: "#1890ff" }}
// // //                 prefix="$"
// // //               />
// // //             </Col>
// // //             <Col xs={24} sm={8}>
// // //               <Statistic
// // //                 title="Pending Payments"
// // //                 value={statistics.financial.pendingPayments}
// // //                 precision={0}
// // //                 valueStyle={{ color: "#faad14" }}
// // //                 prefix="$"
// // //               />
// // //             </Col>
// // //           </Row>
// // //         </Card>
// // //       </Col>

// // //       {/* Sale Details */}
// // //       <Col xs={24}>
// // //         <Card title="Recent Sales">
// // //           <Table
// // //             columns={[
// // //               {
// // //                 title: "Property",
// // //                 dataIndex: "title",
// // //                 key: "title",
// // //               },
// // //               {
// // //                 title: "Sale Price",
// // //                 dataIndex: "salePrice",
// // //                 key: "salePrice",
// // //                 render: (price) => `$${price.toLocaleString()}`,
// // //               },
// // //               {
// // //                 title: "Date",
// // //                 dataIndex: "date",
// // //                 key: "date",
// // //               },
// // //             ]}
// // //             dataSource={statistics.sellDetails}
// // //             rowKey="id"
// // //             pagination={false}
// // //             scroll={{ x: 600 }}
// // //           />
// // //         </Card>
// // //       </Col>
// // //     </Row>
// // //   );

// // //   const tabItems = [
// // //     {
// // //       key: "profile",
// // //       label: (
// // //         <span style={{ display: "flex", alignItems: "center", gap: "8px" }}>
// // //           <User size={18} />
// // //           Profile
// // //         </span>
// // //       ),
// // //       children: renderProfileTab(),
// // //     },
// // //     {
// // //       key: "security",
// // //       label: (
// // //         <span style={{ display: "flex", alignItems: "center", gap: "8px" }}>
// // //           <Shield size={18} />
// // //           Security
// // //         </span>
// // //       ),
// // //       children: renderSecurityTab(),
// // //     },
// // //     {
// // //       key: "notifications",
// // //       label: (
// // //         <span style={{ display: "flex", alignItems: "center", gap: "8px" }}>
// // //           <Bell size={18} />
// // //           Notifications
// // //         </span>
// // //       ),
// // //       children: renderNotificationsTab(),
// // //     },
// // //     {
// // //       key: "language",
// // //       label: (
// // //         <span style={{ display: "flex", alignItems: "center", gap: "8px" }}>
// // //           <GlobeAltIcon className="w-[18px] h-[18px]" />
// // //           Language
// // //         </span>
// // //       ),
// // //       children: renderLanguageTab(),
// // //     },
// // //     {
// // //       key: "devices",
// // //       label: (
// // //         <span style={{ display: "flex", alignItems: "center", gap: "8px" }}>
// // //           <DevicePhoneMobileIcon className="w-[18px] h-[18px]" />
// // //           Devices
// // //         </span>
// // //       ),
// // //       children: renderDevicesTab(),
// // //     },
// // //     {
// // //       key: "packages",
// // //       label: (
// // //         <span style={{ display: "flex", alignItems: "center", gap: "8px" }}>
// // //           <CreditCard size={18} />
// // //           Packages
// // //         </span>
// // //       ),
// // //       children: renderPackagesTab(),
// // //     },
// // //     {
// // //       key: "properties",
// // //       label: (
// // //         <span style={{ display: "flex", alignItems: "center", gap: "8px" }}>
// // //           <Home size={18} />
// // //           My Properties
// // //         </span>
// // //       ),
// // //       children: renderPropertiesTab(),
// // //     },
// // //     {
// // //       key: "statistics",
// // //       label: (
// // //         <span style={{ display: "flex", alignItems: "center", gap: "8px" }}>
// // //           <BarChart size={18} />
// // //           Statistics
// // //         </span>
// // //       ),
// // //       children: renderStatisticsTab(),
// // //     },
// // //   ];

// // //   return (
// // //     <div
// // //       style={{
// // //         minHeight: "100vh",
// // //         backgroundColor: "#f5f5f5",
// // //         padding: "24px 0",
// // //       }}
// // //     >
// // //       <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 16px" }}>
// // //         <Card>
// // //           {/* Header */}
// // //           <div style={{ marginBottom: 24 }}>
// // //             <Title level={2} style={{ color: "#1e498c", margin: 0 }}>
// // //               Settings
// // //             </Title>
// // //             <Text type="secondary">
// // //               Manage your account settings and preferences
// // //             </Text>
// // //           </div>

// // //           {/* Tabs */}
// // //           <Tabs
// // //             activeKey={activeTab}
// // //             onChange={setActiveTab}
// // //             items={tabItems}
// // //             tabPosition="left"
// // //             style={{ minHeight: 400 }}
// // //           />
// // //         </Card>

// // //         {/* Modals */}
// // //         <Modal
// // //           title="Cancel Package"
// // //           open={showCancelModal}
// // //           onCancel={() => setShowCancelModal(false)}
// // //           footer={[
// // //             <Button key="cancel" onClick={() => setShowCancelModal(false)}>
// // //               Cancel
// // //             </Button>,
// // //             <Button
// // //               key="confirm"
// // //               type="primary"
// // //               danger
// // //               loading={isPlansLoading}
// // //               onClick={handleCancelSubscription}
// // //             >
// // //               Confirm Cancellation
// // //             </Button>,
// // //           ]}
// // //         >
// // //           <p>
// // //             Are you sure you want to cancel your{" "}
// // //             {
// // //               (
// // //                 packages.find(
// // //                   (p) =>
// // //                     p.id ===
// // //                     boughtPackages.find((p) => p.id === selectedPlan)?.packageId
// // //                 ) ||
// // //                 adPackages.find(
// // //                   (p) =>
// // //                     p.id ===
// // //                     boughtPackages.find((p) => p.id === selectedPlan)?.packageId
// // //                 )
// // //               )?.name
// // //             }{" "}
// // //             package? You will lose access to its features.
// // //           </p>
// // //         </Modal>

// // //         <Modal
// // //           title={actionType === "stopBoost" ? "Stop Boost" : "Mark as Sold"}
// // //           open={showActionModal}
// // //           onCancel={() => setShowActionModal(false)}
// // //           footer={[
// // //             <Button key="cancel" onClick={() => setShowActionModal(false)}>
// // //               Cancel
// // //             </Button>,
// // //             <Button
// // //               key="confirm"
// // //               type="primary"
// // //               danger
// // //               loading={isPlansLoading}
// // //               onClick={confirmPropertyAction}
// // //             >
// // //               Confirm
// // //             </Button>,
// // //           ]}
// // //         >
// // //           <p>
// // //             Are you sure you want to{" "}
// // //             {actionType === "stopBoost" ? "stop boosting" : "mark as sold"} the
// // //             property "
// // //             {activeProperties.find((p) => p.id === selectedProperty)?.title}"?
// // //           </p>
// // //         </Modal>
// // //       </div>
// // //     </div>
// // //   );
// // // };

// // // export default Settings;
// // import {
// //   DevicePhoneMobileIcon,
// //   GlobeAltIcon,
// // } from "@heroicons/react/24/outline";
// // import {
// //   Badge,
// //   Button,
// //   Card,
// //   Col,
// //   Input,
// //   List,
// //   message,
// //   Modal,
// //   Row,
// //   Skeleton,
// //   Space,
// //   Statistic,
// //   Switch,
// //   Table,
// //   Tabs,
// //   Tag,
// //   Typography,
// // } from "antd";
// // import React from "react";
// // import {
// //   BarChart,
// //   Bell,
// //   CheckCircle,
// //   CreditCard,
// //   DollarSign,
// //   Home,
// //   PauseCircle,
// //   PlayCircle,
// //   Rocket,
// //   Shield,
// //   Trash2,
// //   User,
// // } from "lucide-react";
// // import { useContext, useState } from "react";
// // import { toast } from "react-hot-toast";
// // import { AuthContext } from "../../../context/AuthContext";
// // import handlePurchasePackage from "../../../shared/hooks/handlePurchasePackage";
// // import useGetRolePack from "../../../shared/hooks/useGetRolePack";
// // import ChangePassword from "../ChangePassword";
// // import GoogleTranslate2 from "./GoogleTranslate2";
// // import UserProfile from "./UserProfile";

// // const { Title, Text } = Typography;

// // const Settings = () => {
// //   const { currentUser, updateUser } = useContext(AuthContext);
// //   const [activeTab, setActiveTab] = useState("profile");
// //   const [showCancelModal, setShowCancelModal] = useState(false);
// //   const [showActionModal, setShowActionModal] = useState(false);
// //   const [twoFactorEnabled, setTwoFactorEnabled] = useState(
// //     currentUser?.isTwoFactorEnabled
// //   );
// //   const [selectedPlan, setSelectedPlan] = useState(null);
// //   const [selectedProperty, setSelectedProperty] = useState(null);
// //   const [actionType, setActionType] = useState("");
// //   const { packages, isLoading: isPlansLoading } = useGetRolePack();

// //   // Properties states
// //   const [activeProperties, setActiveProperties] = useState([
// //     {
// //       id: "1",
// //       title: "Luxury Villa",
// //       price: 1250000,
// //       status: "active",
// //       boosted: false,
// //       advertised: false,
// //     },
// //     {
// //       id: "2",
// //       title: "Downtown Apartment",
// //       price: 450000,
// //       status: "active",
// //       boosted: false,
// //       advertised: false,
// //     },
// //     {
// //       id: "3",
// //       title: "Beachfront Condo",
// //       price: 780000,
// //       status: "active",
// //       boosted: false,
// //       advertised: false,
// //     },
// //     {
// //       id: "4",
// //       title: "Suburban House",
// //       price: 600000,
// //       status: "active",
// //       boosted: false,
// //       advertised: false,
// //     },
// //     {
// //       id: "5",
// //       title: "City Loft",
// //       price: 400000,
// //       status: "active",
// //       boosted: false,
// //       advertised: false,
// //     },
// //   ]);
// //   const [soldProperties, setSoldProperties] = useState([
// //     {
// //       id: "s1",
// //       title: "Lake Cottage",
// //       price: 350000,
// //       status: "sold",
// //       saleDate: "2025-03-10",
// //     },
// //     {
// //       id: "s2",
// //       title: "Mountain Cabin",
// //       price: 280000,
// //       status: "sold",
// //       saleDate: "2025-02-15",
// //     },
// //     {
// //       id: "s3",
// //       title: "Urban Studio",
// //       price: 320000,
// //       status: "sold",
// //       saleDate: "2025-01-20",
// //     },
// //   ]);
// //   const [activeSearch, setActiveSearch] = useState("");
// //   const [soldSearch, setSoldSearch] = useState("");
// //   const [activePage, setActivePage] = useState(1);
// //   const [soldPage, setSoldPage] = useState(1);
// //   const itemsPerPage = 5;

// //   const adPackages = [
// //     {
// //       id: "listing_boost",
// //       name: "Listing Boost",
// //       price: 9.99,
// //       duration: "7 days",
// //       features: ["Top of search and maps", "Sponsored badge"],
// //       type: "advertisement",
// //     },
// //     {
// //       id: "profile_boost",
// //       name: "Profile Boost",
// //       price: 14.99,
// //       duration: "7 days",
// //       features: ["Highlighted in Agent Finder", "Sponsored badge"],
// //       type: "advertisement",
// //     },
// //     {
// //       id: "combo_boost",
// //       name: "Combo Boost",
// //       price: 19.99,
// //       duration: "7 days",
// //       features: ["Listing and profile boost", "Sponsored badge"],
// //       type: "advertisement",
// //     },
// //   ];

// //   const boughtPackages = [
// //     {
// //       id: "p1",
// //       packageId: "homeowner_plus",
// //       type: "subscription",
// //       purchaseDate: "2025-05-15",
// //       status: "active",
// //       expiry: "2025-06-27",
// //     },
// //     {
// //       id: "p2",
// //       packageId: "listing_boost",
// //       type: "advertisement",
// //       purchaseDate: "2025-06-10",
// //       status: "active",
// //       expiry: "2025-06-19",
// //     },
// //     {
// //       id: "p3",
// //       packageId: "agent_pro",
// //       type: "subscription",
// //       purchaseDate: "2025-04-01",
// //       status: "expired",
// //       expiry: "2025-05-01",
// //     },
// //     {
// //       id: "p4",
// //       packageId: "profile_boost",
// //       type: "advertisement",
// //       purchaseDate: "2025-05-20",
// //       status: "paused",
// //       expiry: "2025-05-27",
// //     },
// //     {
// //       id: "p5",
// //       packageId: "basic_user",
// //       type: "subscription",
// //       purchaseDate: "2025-03-01",
// //       status: "expired",
// //       expiry: null,
// //     },
// //   ];

// //   // Static statistics
// //   const statistics = {
// //     sellCounts: { totalSold: 5, activeListings: 5, boostedProperties: 0 },
// //     financial: {
// //       totalRevenue: 2500000,
// //       averageSalePrice: 500000,
// //       pendingPayments: 150000,
// //     },
// //     sellDetails: [
// //       {
// //         id: "s1",
// //         title: "Suburban House",
// //         salePrice: 600000,
// //         date: "2025-05-15",
// //       },
// //       { id: "s2", title: "City Loft", salePrice: 400000, date: "2025-04-20" },
// //       {
// //         id: "s3",
// //         title: "Lake Cottage",
// //         salePrice: 350000,
// //         date: "2025-03-10",
// //       },
// //     ],
// //   };

// //   // Mock active packages
// //   const activeSubscription =
// //     currentUser?.activeSubscription ||
// //     boughtPackages.find(
// //       (p) => p.status === "active" && p.type === "subscription"
// //     ) ||
// //     null;
// //   const activeAdvertisement =
// //     currentUser?.activeAdvertisement ||
// //     boughtPackages.find(
// //       (p) => p.status === "active" && p.type === "advertisement"
// //     ) ||
// //     null;
// //   const currentRole =
// //     currentUser?.role ||
// //     (activeSubscription
// //       ? packages.find((p) => p.id === activeSubscription.packageId)?.role
// //       : "user");

// //   // Mock countdown
// //   const getCountdown = (expiry) => {
// //     if (!expiry) return "N/A";
// //     const now = new Date();
// //     const expiryDate = new Date(expiry);
// //     const diff = expiryDate - now;
// //     if (diff <= 0) return "Expired";
// //     const days = Math.floor(diff / (1000 * 60 * 60 * 24));
// //     const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
// //     const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
// //     return `${days}d ${hours}h ${minutes}m`;
// //   };

// //   const handleTwoFactorEnabled = async (checked) => {
// //     try {
// //       if (checked) {
// //         // User is turning ON 2FA
// //         await apiRequest.post("/authentication/setup-2fa");
// //         message.success("Two-Factor Authentication enabled.");
// //       } else {
// //         // User is turning OFF 2FA
// //         await apiRequest.post("/authentication/remove-2fa");
// //         message.success("Two-Factor Authentication disabled.");
// //       }
// //       setTwoFactorEnabled(checked);
// //     } catch (error) {
// //       console.error("2FA toggle error:", error);
// //       message.error("Failed to update Two-Factor Authentication setting.");
// //     }
// //   };

// //   const handlePausePackage = (packageId) => {
// //     setTimeout(() => {
// //       const pkg = boughtPackages.find((p) => p.id === packageId);
// //       pkg.status = "paused";
// //       if (activeSubscription?.id === packageId) {
// //         updateUser({ ...currentUser, activeSubscription: null, role: "user" });
// //       } else if (activeAdvertisement?.id === packageId) {
// //         updateUser({ ...currentUser, activeAdvertisement: null });
// //       }
// //       toast.success("Package paused!");
// //     }, 1000);
// //   };

// //   const handleRestartPackage = (packageId) => {
// //     setTimeout(() => {
// //       const pkg = boughtPackages.find((p) => p.id === packageId);
// //       pkg.status = "active";
// //       const type = pkg.type;
// //       const pkgDetails =
// //         type === "subscription"
// //           ? packages.find((p) => p.id === pkg.packageId)
// //           : adPackages.find((p) => p.id === pkg.packageId);
// //       const newPackage = {
// //         ...pkg,
// //         expiry: new Date(
// //           Date.now() + (type === "subscription" ? 30 : 7) * 24 * 60 * 60 * 1000
// //         )
// //           .toISOString()
// //           .split("T")[0],
// //       };
// //       const updatedUser = {
// //         ...currentUser,
// //         [type === "subscription"
// //           ? "activeSubscription"
// //           : "activeAdvertisement"]: newPackage,
// //         role: type === "subscription" ? pkgDetails.role : currentRole,
// //       };
// //       updateUser(updatedUser);
// //       toast.success("Package restarted!");
// //     }, 1000);
// //   };

// //   const handleCancelSubscription = () => {
// //     setTimeout(() => {
// //       const pkg = boughtPackages.find((p) => p.id === selectedPlan);
// //       pkg.status = "expired";
// //       if (activeSubscription?.id === selectedPlan) {
// //         updateUser({ ...currentUser, activeSubscription: null, role: "user" });
// //       } else if (activeAdvertisement?.id === selectedPlan) {
// //         updateUser({ ...currentUser, activeAdvertisement: null });
// //       }
// //       toast.success("Package canceled!");
// //       setShowCancelModal(false);
// //     }, 1000);
// //   };

// //   // Property handlers
// //   const handlePropertyAction = (propertyId, action) => {
// //     const property = activeProperties.find((p) => p.id === propertyId);
// //     if (property.status === "sold" && action !== "view") {
// //       toast.error("Cannot modify a sold property.");
// //       return;
// //     }

// //     const activeBoosts = activeProperties.filter((p) => p.boosted).length;
// //     const activeAds = activeProperties.filter((p) => p.advertised).length;

// //     if (action === "boost" && currentRole === "user") {
// //       toast.error("Boosting requires a Homeowner Plus or Agent Pro package.");
// //       return;
// //     }
// //     if (
// //       action === "boost" &&
// //       currentRole === "homeowner_plus" &&
// //       activeBoosts >= 1
// //     ) {
// //       toast.error("Homeowner Plus allows only one active boost.");
// //       return;
// //     }
// //     if (action === "advertise" && currentRole === "user") {
// //       toast.error(
// //         "Advertising requires a Homeowner Plus or Agent Pro package."
// //       );
// //       return;
// //     }
// //     if (
// //       action === "advertise" &&
// //       currentRole === "homeowner_plus" &&
// //       activeAds >= 1
// //     ) {
// //       toast.error("Homeowner Plus allows only one active advertisement.");
// //       return;
// //     }

// //     if (action === "stopBoost" || action === "sold") {
// //       setSelectedProperty(propertyId);
// //       setActionType(action);
// //       setShowActionModal(true);
// //     } else {
// //       setTimeout(() => {
// //         setActiveProperties((prev) =>
// //           prev.map((p) =>
// //             p.id === propertyId
// //               ? {
// //                   ...p,
// //                   boosted: action === "boost" ? true : p.boosted,
// //                   advertised: action === "advertise" ? true : p.advertised,
// //                 }
// //               : p
// //           )
// //         );
// //         toast.success(
// //           action === "boost" ? "Property boosted!" : "Advertisement started!"
// //         );
// //       }, 1000);
// //     }
// //   };

// //   const confirmPropertyAction = () => {
// //     setTimeout(() => {
// //       if (actionType === "sold") {
// //         const property = activeProperties.find(
// //           (p) => p.id === selectedProperty
// //         );
// //         setActiveProperties((prev) =>
// //           prev.filter((p) => p.id !== selectedProperty)
// //         );
// //         setSoldProperties((prev) => [
// //           ...prev,
// //           {
// //             ...property,
// //             status: "sold",
// //             saleDate: new Date().toISOString().split("T")[0],
// //           },
// //         ]);
// //         toast.success("Property marked as sold!");
// //       } else {
// //         setActiveProperties((prev) =>
// //           prev.map((p) =>
// //             p.id === selectedProperty ? { ...p, boosted: false } : p
// //           )
// //         );
// //         toast.success("Boost stopped!");
// //       }
// //       setShowActionModal(false);
// //     }, 1000);
// //   };

// //   // Pagination and search
// //   const filteredActiveProperties = activeProperties.filter((p) =>
// //     p.title.toLowerCase().includes(activeSearch.toLowerCase())
// //   );
// //   const filteredSoldProperties = soldProperties.filter((p) =>
// //     p.title.toLowerCase().includes(soldSearch.toLowerCase())
// //   );

// //   console.log(currentUser);

// //   // Table columns
// //   const activePropertiesColumns = [
// //     {
// //       title: "Title",
// //       dataIndex: "title",
// //       key: "title",
// //     },
// //     {
// //       title: "Price",
// //       dataIndex: "price",
// //       key: "price",
// //       render: (price) => `$${price.toLocaleString()}`,
// //     },
// //     {
// //       title: "Status",
// //       dataIndex: "status",
// //       key: "status",
// //       render: (_, record) => (
// //         <Tag
// //           color={
// //             record.boosted ? "green" : record.advertised ? "blue" : "default"
// //           }
// //         >
// //           {record.boosted
// //             ? "Boosted"
// //             : record.advertised
// //             ? "Advertised"
// //             : "Active"}
// //         </Tag>
// //       ),
// //     },
// //     {
// //       title: "Actions",
// //       key: "actions",
// //       render: (_, record) => (
// //         <Space size="small" wrap>
// //           <Button
// //             size="small"
// //             type={record.boosted ? "default" : "primary"}
// //             onClick={() =>
// //               handlePropertyAction(
// //                 record.id,
// //                 record.boosted ? "stopBoost" : "boost"
// //               )
// //             }
// //             disabled={
// //               record.status === "sold" ||
// //               isPlansLoading ||
// //               (currentRole === "user" && !record.boosted)
// //             }
// //             icon={
// //               record.boosted ? <PauseCircle size={14} /> : <Rocket size={14} />
// //             }
// //           >
// //             {record.boosted ? "Stop Boost" : "Boost"}
// //           </Button>
// //           <Button
// //             size="small"
// //             type={record.advertised ? "default" : "primary"}
// //             onClick={() => handlePropertyAction(record.id, "advertise")}
// //             disabled={
// //               record.status === "sold" ||
// //               record.advertised ||
// //               isPlansLoading ||
// //               currentRole === "user"
// //             }
// //             icon={<DollarSign size={14} />}
// //           >
// //             {record.advertised ? "Advertised" : "Advertise"}
// //           </Button>
// //           <Button
// //             size="small"
// //             onClick={() => handlePropertyAction(record.id, "sold")}
// //             disabled={record.status === "sold" || isPlansLoading}
// //             icon={<CheckCircle size={14} />}
// //           >
// //             Mark Sold
// //           </Button>
// //         </Space>
// //       ),
// //     },
// //   ];

// //   const soldPropertiesColumns = [
// //     {
// //       title: "Title",
// //       dataIndex: "title",
// //       key: "title",
// //     },
// //     {
// //       title: "Price",
// //       dataIndex: "price",
// //       key: "price",
// //       render: (price) => `$${price.toLocaleString()}`,
// //     },
// //     {
// //       title: "Sale Date",
// //       dataIndex: "saleDate",
// //       key: "saleDate",
// //     },
// //   ];

// //   const boughtPackagesColumns = [
// //     {
// //       title: "Package",
// //       dataIndex: "packageId",
// //       key: "packageId",
// //       render: (packageId) => {
// //         const pkg =
// //           packages.find((p) => p.id === packageId) ||
// //           adPackages.find((p) => p.id === packageId);
// //         return pkg?.name || packageId;
// //       },
// //     },
// //     {
// //       title: "Type",
// //       dataIndex: "type",
// //       key: "type",
// //       render: (type) => type.charAt(0).toUpperCase() + type.slice(1),
// //     },
// //     {
// //       title: "Purchase Date",
// //       dataIndex: "purchaseDate",
// //       key: "purchaseDate",
// //     },
// //     {
// //       title: "Status",
// //       dataIndex: "status",
// //       key: "status",
// //       render: (status) => {
// //         const color =
// //           status === "active"
// //             ? "green"
// //             : status === "paused"
// //             ? "orange"
// //             : "default";
// //         return (
// //           <Tag color={color}>
// //             {status.charAt(0).toUpperCase() + status.slice(1)}
// //           </Tag>
// //         );
// //       },
// //     },
// //     {
// //       title: "Actions",
// //       key: "actions",
// //       render: (_, record) => (
// //         <Space size="small">
// //           {record.status === "active" && (
// //             <Button
// //               size="small"
// //               onClick={() => handlePausePackage(record.id)}
// //               disabled={isPlansLoading}
// //               icon={<PauseCircle size={14} />}
// //             >
// //               Pause
// //             </Button>
// //           )}
// //           {record.status === "paused" && (
// //             <Button
// //               size="small"
// //               type="primary"
// //               onClick={() => handleRestartPackage(record.id)}
// //               disabled={isPlansLoading}
// //               icon={<PlayCircle size={14} />}
// //             >
// //               Restart
// //             </Button>
// //           )}
// //           {(record.status === "active" || record.status === "paused") && (
// //             <Button
// //               size="small"
// //               danger
// //               onClick={() => {
// //                 setSelectedPlan(record.id);
// //                 setShowCancelModal(true);
// //               }}
// //               disabled={isPlansLoading}
// //               icon={<Trash2 size={14} />}
// //             >
// //               Cancel
// //             </Button>
// //           )}
// //         </Space>
// //       ),
// //     },
// //   ];

// //   const renderSecurityTab = () => (
// //     <Card title="Security Settings">
// //       <List
// //         itemLayout="horizontal"
// //         dataSource={[
// //           {
// //             title: "Two-Factor Authentication",
// //             description: "Add an extra layer of security to your account",
// //             action: (
// //               <Switch
// //                 checked={twoFactorEnabled}
// //                 onChange={(checked) => handleTwoFactorEnabled(checked)}
// //               />
// //             ),
// //           },
// //           {
// //             title: "Change Password",
// //             description: "Update your password regularly",
// //             action: <ChangePassword />,
// //           },
// //         ]}
// //         renderItem={(item) => (
// //           <List.Item actions={[item.action]}>
// //             <List.Item.Meta title={item.title} description={item.description} />
// //           </List.Item>
// //         )}
// //       />
// //     </Card>
// //   );

// //   const renderNotificationsTab = () => (
// //     <Card title="Notification Preferences">
// //       <List
// //         itemLayout="horizontal"
// //         dataSource={[
// //           {
// //             title: "Email Notifications",
// //             description: "Receive updates about your account",
// //             action: <Switch defaultChecked />,
// //           },
// //           {
// //             title: "Push Notifications",
// //             description: "Receive notifications on your devices",
// //             action: <Switch />,
// //           },
// //         ]}
// //         renderItem={(item) => (
// //           <List.Item actions={[item.action]}>
// //             <List.Item.Meta title={item.title} description={item.description} />
// //           </List.Item>
// //         )}
// //       />
// //     </Card>
// //   );

// //   const renderLanguageTab = () => (
// //     <Card title="Language Settings">
// //       <GoogleTranslate2 />
// //     </Card>
// //   );

// //   const renderDevicesTab = () => (
// //     <Card title="Connected Devices">
// //       <List
// //         itemLayout="horizontal"
// //         dataSource={[
// //           {
// //             title: "Current Device",
// //             description: "Windows PC - Chrome Browser",
// //             status: "active",
// //           },
// //           {
// //             title: "iPhone 13",
// //             description: "Last active 2 days ago",
// //             status: "inactive",
// //           },
// //         ]}
// //         renderItem={(item, index) => (
// //           <List.Item
// //             key={index}
// //             actions={[
// //               item.status === "active" ? (
// //                 <Badge status="success" text="Active" />
// //               ) : (
// //                 <Button type="link" danger>
// //                   Remove
// //                 </Button>
// //               ),
// //             ]}
// //           >
// //             <List.Item.Meta title={item.title} description={item.description} />
// //           </List.Item>
// //         )}
// //       />
// //     </Card>
// //   );

// //   const renderPackagesTab = () => (
// //     <Row gutter={[24, 24]}>
// //       {/* Active Packages */}
// //       {(activeSubscription || activeAdvertisement) && (
// //         <Col xs={24}>
// //           <Card title="Active Packages" style={{ backgroundColor: "#f6ffed" }}>
// //             <Row gutter={[16, 16]}>
// //               {activeSubscription && (
// //                 <Col xs={24} md={12}>
// //                   <Card size="small">
// //                     <Statistic
// //                       title={
// //                         packages.find(
// //                           (p) => p.id === activeSubscription.packageId
// //                         )?.name
// //                       }
// //                       value={getCountdown(activeSubscription.expiry)}
// //                       prefix={
// //                         <CheckCircle size={20} style={{ color: "#52c41a" }} />
// //                       }
// //                     />
// //                     <Text type="secondary">
// //                       Subscription • Expires: {activeSubscription.expiry}
// //                     </Text>
// //                   </Card>
// //                 </Col>
// //               )}
// //               {activeAdvertisement && (
// //                 <Col xs={24} md={12}>
// //                   <Card size="small">
// //                     <Statistic
// //                       title={
// //                         adPackages.find(
// //                           (p) => p.id === activeAdvertisement.packageId
// //                         )?.name
// //                       }
// //                       value={getCountdown(activeAdvertisement.expiry)}
// //                       prefix={<Rocket size={20} style={{ color: "#1890ff" }} />}
// //                     />
// //                     <Text type="secondary">
// //                       Advertisement • Expires: {activeAdvertisement.expiry}
// //                     </Text>
// //                   </Card>
// //                 </Col>
// //               )}
// //             </Row>
// //           </Card>
// //         </Col>
// //       )}

// //       {/* Purchased Packages */}
// //       <Col xs={24}>
// //         <Card title="Purchased Packages">
// //           <Table
// //             columns={boughtPackagesColumns}
// //             dataSource={boughtPackages}
// //             rowKey="id"
// //             pagination={false}
// //             scroll={{ x: 800 }}
// //           />
// //         </Card>
// //       </Col>

// //       {/* Subscription Packages */}
// //       <Col xs={24}>
// //         <Card title="Subscription Packages">
// //           {isPlansLoading ? (
// //             <Row gutter={[16, 16]}>
// //               {Array(3)
// //                 .fill(0)
// //                 .map((_, i) => (
// //                   <Col xs={24} sm={12} lg={8} key={i}>
// //                     <Skeleton active />
// //                   </Col>
// //                 ))}
// //             </Row>
// //           ) : (
// //             <Row gutter={[16, 16]}>
// //               {packages.map((pkg) => (
// //                 <Col xs={24} sm={12} lg={8} key={pkg.id}>
// //                   <Card
// //                     hoverable
// //                     actions={[
// //                       <Button
// //                         key="purchase"
// //                         type="primary"
// //                         onClick={() =>
// //                           handlePurchasePackage(pkg.id, currentUser)
// //                         }
// //                         disabled={
// //                           (activeSubscription?.packageId === pkg.id &&
// //                             activeSubscription?.status === "active") ||
// //                           isPlansLoading
// //                         }
// //                         loading={isPlansLoading}
// //                         block
// //                       >
// //                         {activeSubscription?.packageId === pkg.id &&
// //                         activeSubscription?.status === "active"
// //                           ? "Active"
// //                           : "Purchase"}
// //                       </Button>,
// //                     ]}
// //                   >
// //                     <div style={{ position: "relative" }}>
// //                       <Title level={4}>{pkg.name}</Title>
// //                       {activeSubscription?.packageId === pkg.id &&
// //                         activeSubscription?.status === "active" && (
// //                           <Badge
// //                             status="success"
// //                             text="Active"
// //                             style={{ position: "absolute", top: 0, right: 0 }}
// //                           />
// //                         )}
// //                     </div>
// //                     <Title
// //                       level={2}
// //                       style={{ color: "#1e498c", margin: "16px 0" }}
// //                     >
// //                       ${pkg.price.toFixed(2)}
// //                       {pkg.price > 0 && (
// //                         <Text type="secondary" style={{ fontSize: 14 }}>
// //                           /mo
// //                         </Text>
// //                       )}
// //                     </Title>
// //                     <Text type="secondary">{pkg.duration}</Text>
// //                     <List
// //                       size="small"
// //                       dataSource={pkg.features}
// //                       renderItem={(feature) => (
// //                         <List.Item>
// //                           <CheckCircle
// //                             size={16}
// //                             style={{ color: "#52c41a", marginRight: 8 }}
// //                           />
// //                           {feature}
// //                         </List.Item>
// //                       )}
// //                     />
// //                   </Card>
// //                 </Col>
// //               ))}
// //             </Row>
// //           )}
// //         </Card>
// //       </Col>

// //       {/* Advertisement Packages */}
// //       <Col xs={24}>
// //         <Card title="Advertisement Packages">
// //           <Row gutter={[16, 16]}>
// //             {adPackages.map((pkg) => (
// //               <Col xs={24} sm={12} lg={8} key={pkg.id}>
// //                 <Card
// //                   hoverable
// //                   actions={[
// //                     <Button
// //                       key="purchase"
// //                       type="primary"
// //                       onClick={() =>
// //                         handlePurchasePackage(pkg.id, "advertisement")
// //                       }
// //                       disabled={
// //                         (activeAdvertisement?.packageId === pkg.id &&
// //                           activeAdvertisement?.status === "active") ||
// //                         isPlansLoading
// //                       }
// //                       loading={isPlansLoading}
// //                       block
// //                     >
// //                       {activeAdvertisement?.packageId === pkg.id &&
// //                       activeAdvertisement?.status === "active"
// //                         ? "Active"
// //                         : "Purchase"}
// //                     </Button>,
// //                   ]}
// //                 >
// //                   <div style={{ position: "relative" }}>
// //                     <Title level={4}>{pkg.name}</Title>
// //                     {activeAdvertisement?.packageId === pkg.id &&
// //                       activeAdvertisement?.status === "active" && (
// //                         <Badge
// //                           status="success"
// //                           text="Active"
// //                           style={{ position: "absolute", top: 0, right: 0 }}
// //                         />
// //                       )}
// //                   </div>
// //                   <Title
// //                     level={2}
// //                     style={{ color: "#1e498c", margin: "16px 0" }}
// //                   >
// //                     ${pkg.price.toFixed(2)}
// //                   </Title>
// //                   <Text type="secondary">{pkg.duration}</Text>
// //                   <List
// //                     size="small"
// //                     dataSource={pkg.features}
// //                     renderItem={(feature) => (
// //                       <List.Item>
// //                         <CheckCircle
// //                           size={16}
// //                           style={{ color: "#52c41a", marginRight: 8 }}
// //                         />
// //                         {feature}
// //                       </List.Item>
// //                     )}
// //                   />
// //                 </Card>
// //               </Col>
// //             ))}
// //           </Row>
// //         </Card>
// //       </Col>
// //     </Row>
// //   );

// //   const renderPropertiesTab = () => (
// //     <Row gutter={[24, 24]}>
// //       {/* Active Properties */}
// //       <Col xs={24}>
// //         <Card
// //           title="Active Listings"
// //           extra={
// //             <Input.Search
// //               placeholder="Search properties..."
// //               value={activeSearch}
// //               onChange={(e) => {
// //                 setActiveSearch(e.target.value);
// //                 setActivePage(1);
// //               }}
// //               style={{ width: 200 }}
// //             />
// //           }
// //         >
// //           {isPlansLoading ? (
// //             <Skeleton active />
// //           ) : (
// //             <Table
// //               columns={activePropertiesColumns}
// //               dataSource={filteredActiveProperties}
// //               rowKey="id"
// //               pagination={{
// //                 current: activePage,
// //                 pageSize: itemsPerPage,
// //                 total: filteredActiveProperties.length,
// //                 onChange: setActivePage,
// //                 showSizeChanger: false,
// //               }}
// //               scroll={{ x: 800 }}
// //             />
// //           )}
// //         </Card>
// //       </Col>

// //       {/* Sold Properties */}
// //       <Col xs={24}>
// //         <Card
// //           title="Sold Properties"
// //           extra={
// //             <Input.Search
// //               placeholder="Search sold properties..."
// //               value={soldSearch}
// //               onChange={(e) => {
// //                 setSoldSearch(e.target.value);
// //                 setSoldPage(1);
// //               }}
// //               style={{ width: 200 }}
// //             />
// //           }
// //         >
// //           {isPlansLoading ? (
// //             <Skeleton active />
// //           ) : (
// //             <Table
// //               columns={soldPropertiesColumns}
// //               dataSource={filteredSoldProperties}
// //               rowKey="id"
// //               pagination={{
// //                 current: soldPage,
// //                 pageSize: itemsPerPage,
// //                 total: filteredSoldProperties.length,
// //                 onChange: setSoldPage,
// //                 showSizeChanger: false,
// //               }}
// //               scroll={{ x: 800 }}
// //             />
// //           )}
// //         </Card>
// //       </Col>
// //     </Row>
// //   );

// //   const renderStatisticsTab = () => (
// //     <Row gutter={[24, 24]}>
// //       {/* Sale Counts */}
// //       <Col xs={24}>
// //         <Card title="Sale Counts">
// //           <Row gutter={[16, 16]}>
// //             <Col xs={24} sm={8}>
// //               <Statistic
// //                 title="Total Sold"
// //                 value={statistics.sellCounts.totalSold}
// //                 valueStyle={{ color: "#52c41a" }}
// //                 prefix={<CheckCircle size={20} />}
// //               />
// //             </Col>
// //             <Col xs={24} sm={8}>
// //               <Statistic
// //                 title="Active Listings"
// //                 value={statistics.sellCounts.activeListings}
// //                 valueStyle={{ color: "#1890ff" }}
// //                 prefix={<Home size={20} />}
// //               />
// //             </Col>
// //             <Col xs={24} sm={8}>
// //               <Statistic
// //                 title="Boosted Properties"
// //                 value={statistics.sellCounts.boostedProperties}
// //                 valueStyle={{ color: "#722ed1" }}
// //                 prefix={<Rocket size={20} />}
// //               />
// //             </Col>
// //           </Row>
// //         </Card>
// //       </Col>

// //       {/* Financial Statistics */}
// //       <Col xs={24}>
// //         <Card title="Financial Statistics">
// //           <Row gutter={[16, 16]}>
// //             <Col xs={24} sm={8}>
// //               <Statistic
// //                 title="Total Revenue"
// //                 value={statistics.financial.totalRevenue}
// //                 precision={0}
// //                 valueStyle={{ color: "#52c41a" }}
// //                 prefix="$"
// //               />
// //             </Col>
// //             <Col xs={24} sm={8}>
// //               <Statistic
// //                 title="Average Sale Price"
// //                 value={statistics.financial.averageSalePrice}
// //                 precision={0}
// //                 valueStyle={{ color: "#1890ff" }}
// //                 prefix="$"
// //               />
// //             </Col>
// //             <Col xs={24} sm={8}>
// //               <Statistic
// //                 title="Pending Payments"
// //                 value={statistics.financial.pendingPayments}
// //                 precision={0}
// //                 valueStyle={{ color: "#faad14" }}
// //                 prefix="$"
// //               />
// //             </Col>
// //           </Row>
// //         </Card>
// //       </Col>

// //       {/* Sale Details */}
// //       <Col xs={24}>
// //         <Card title="Recent Sales">
// //           <Table
// //             columns={[
// //               {
// //                 title: "Property",
// //                 dataIndex: "title",
// //                 key: "title",
// //               },
// //               {
// //                 title: "Sale Price",
// //                 dataIndex: "salePrice",
// //                 key: "salePrice",
// //                 render: (price) => `$${price.toLocaleString()}`,
// //               },
// //               {
// //                 title: "Date",
// //                 dataIndex: "date",
// //                 key: "date",
// //               },
// //             ]}
// //             dataSource={statistics.sellDetails}
// //             rowKey="id"
// //             pagination={false}
// //             scroll={{ x: 600 }}
// //           />
// //         </Card>
// //       </Col>
// //     </Row>
// //   );

// //   const tabItems = [
// //     {
// //       key: "profile",
// //       label: (
// //         <span style={{ display: "flex", alignItems: "center", gap: "8px" }}>
// //           <User size={18} />
// //           Profile
// //         </span>
// //       ),
// //       children: <UserProfile />,
// //     },
// //     {
// //       key: "security",
// //       label: (
// //         <span style={{ display: "flex", alignItems: "center", gap: "8px" }}>
// //           <Shield size={18} />
// //           Security
// //         </span>
// //       ),
// //       children: renderSecurityTab(),
// //     },
// //     {
// //       key: "notifications",
// //       label: (
// //         <span style={{ display: "flex", alignItems: "center", gap: "8px" }}>
// //           <Bell size={18} />
// //           Notifications
// //         </span>
// //       ),
// //       children: renderNotificationsTab(),
// //     },
// //     {
// //       key: "language",
// //       label: (
// //         <span style={{ display: "flex", alignItems: "center", gap: "8px" }}>
// //           <GlobeAltIcon className="w-[18px] h-[18px]" />
// //           Language
// //         </span>
// //       ),
// //       children: renderLanguageTab(),
// //     },
// //     {
// //       key: "devices",
// //       label: (
// //         <span style={{ display: "flex", alignItems: "center", gap: "8px" }}>
// //           <DevicePhoneMobileIcon className="w-[18px] h-[18px]" />
// //           Devices
// //         </span>
// //       ),
// //       children: renderDevicesTab(),
// //     },
// //     {
// //       key: "packages",
// //       label: (
// //         <span style={{ display: "flex", alignItems: "center", gap: "8px" }}>
// //           <CreditCard size={18} />
// //           Packages
// //         </span>
// //       ),
// //       children: renderPackagesTab(),
// //     },
// //     {
// //       key: "properties",
// //       label: (
// //         <span style={{ display: "flex", alignItems: "center", gap: "8px" }}>
// //           <Home size={18} />
// //           My Properties
// //         </span>
// //       ),
// //       children: renderPropertiesTab(),
// //     },
// //     {
// //       key: "statistics",
// //       label: (
// //         <span style={{ display: "flex", alignItems: "center", gap: "8px" }}>
// //           <BarChart size={18} />
// //           Statistics
// //         </span>
// //       ),
// //       children: renderStatisticsTab(),
// //     },
// //   ];

// //   return (
// //     <div
// //       style={{
// //         minHeight: "100vh",
// //         backgroundColor: "#f5f5f5",
// //         padding: "24px 0",
// //       }}
// //     >
// //       <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 16px" }}>
// //         <Card>
// //           {/* Header */}
// //           <div style={{ marginBottom: 24 }}>
// //             <Title level={2} style={{ color: "#1e498c", margin: 0 }}>
// //               Settings
// //             </Title>
// //             <Text type="secondary">
// //               Manage your account settings and preferences
// //             </Text>
// //           </div>

// //           {/* Tabs */}
// //           <Tabs
// //             activeKey={activeTab}
// //             onChange={setActiveTab}
// //             items={tabItems}
// //             tabPosition="left"
// //             style={{ minHeight: 400 }}
// //           />
// //         </Card>

// //         {/* Modals */}
// //         <Modal
// //           title="Cancel Package"
// //           open={showCancelModal}
// //           onCancel={() => setShowCancelModal(false)}
// //           footer={[
// //             <Button key="cancel" onClick={() => setShowCancelModal(false)}>
// //               Cancel
// //             </Button>,
// //             <Button
// //               key="confirm"
// //               type="primary"
// //               danger
// //               loading={isPlansLoading}
// //               onClick={handleCancelSubscription}
// //             >
// //               Confirm Cancellation
// //             </Button>,
// //           ]}
// //         >
// //           <p>
// //             Are you sure you want to cancel your{" "}
// //             {
// //               (
// //                 packages.find(
// //                   (p) =>
// //                     p.id ===
// //                     boughtPackages.find((p) => p.id === selectedPlan)?.packageId
// //                 ) ||
// //                 adPackages.find(
// //                   (p) =>
// //                     p.id ===
// //                     boughtPackages.find((p) => p.id === selectedPlan)?.packageId
// //                 )
// //               )?.name
// //             }{" "}
// //             package? You will lose access to its features.
// //           </p>
// //         </Modal>

// //         <Modal
// //           title={actionType === "stopBoost" ? "Stop Boost" : "Mark as Sold"}
// //           open={showActionModal}
// //           onCancel={() => setShowActionModal(false)}
// //           footer={[
// //             <Button key="cancel" onClick={() => setShowActionModal(false)}>
// //               Cancel
// //             </Button>,
// //             <Button
// //               key="confirm"
// //               type="primary"
// //               danger
// //               loading={isPlansLoading}
// //               onClick={confirmPropertyAction}
// //             >
// //               Confirm
// //             </Button>,
// //           ]}
// //         >
// //           <p>
// //             Are you sure you want to{" "}
// //             {actionType === "stopBoost" ? "stop boosting" : "mark as sold"} the
// //             property "
// //             {activeProperties.find((p) => p.id === selectedProperty)?.title}"?
// //           </p>
// //         </Modal>
// //       </div>
// //     </div>
// //   );
// // };

// // export default Settings;

// import React, { useEffect } from "react";
// import {
//   DevicePhoneMobileIcon,
//   GlobeAltIcon,
// } from "@heroicons/react/24/outline";
// import {
//   Badge,
//   Button,
//   Card,
//   Col,
//   Input,
//   List,
//   message,
//   Pagination,
//   Row,
//   Skeleton,
//   Space,
//   Statistic,
//   Switch,
//   Table,
//   Tabs,
//   Tag,
//   Typography,
// } from "antd";
// import {
//   BarChart,
//   Bell,
//   CheckCircle,
//   CreditCard,
//   Home,
//   Rocket,
//   Shield,
//   User,
// } from "lucide-react";
// import { useContext, useState } from "react";
// import { AuthContext } from "../../../context/AuthContext";
// import useGetRolePack from "../../../shared/hooks/useGetRolePack";
// import ChangePassword from "../ChangePassword";
// import GoogleTranslate2 from "./GoogleTranslate2";
// import UserProfile from "./UserProfile";
// import Packages from "./Packages";
// import useGetUserSessions from "../../../shared/hooks/useGetUserSessions";
// import useGetUserProperty from "../../../shared/hooks/useGetUserProperty";
// import apiRequest from "../../../lib/apiRequest";
// import PropertiesTab from "./PropertiesTab";

// const { Title, Text } = Typography;

// const Settings = () => {
//   const { currentUser, updateUser } = useContext(AuthContext);
//   const [activeTab, setActiveTab] = useState("profile");
//   const [showActionModal, setShowActionModal] = useState(false);
//   const [twoFactorEnabled, setTwoFactorEnabled] = useState(
//     currentUser?.isTwoFactorEnabled || false
//   );
//   const [actionType, setActionType] = useState("");
//   const {
//     packages: apiPackages,
//     isLoading: isPlansLoading,
//     error,
//   } = useGetRolePack();

//   // Properties states
//   const [isLoadingTwoFac, setIsLoadingTwoFac] = useState(false);

//   const itemsPerPage = 5;

//   // Static statistics
//   const statistics = {
//     sellCounts: { totalSold: 5, activeListings: 5, boostedProperties: 0 },
//     financial: {
//       totalRevenue: 2500000,
//       averageSalePrice: 500000,
//       pendingPayments: 150000,
//     },
//     sellDetails: [
//       {
//         id: "s1",
//         title: "Suburban House",
//         salePrice: 600000,
//         date: "2025-05-15",
//       },
//       { id: "s2", title: "City Loft", salePrice: 400000, date: "2025-04-20" },
//       {
//         id: "s3",
//         title: "Lake Cottage",
//         salePrice: 350000,
//         date: "2025-03-10",
//       },
//     ],
//   };

//   const handleTwoFactorEnabled = async (checked) => {
//     setIsLoadingTwoFac(true);
//     try {
//       if (checked) {
//         await apiRequest.post("/authentication/setup-2fa");
//         message.success("Two-Factor Authentication enabled.");
//       } else {
//         await apiRequest.post("/authentication/remove-2fa");
//         message.success("Two-Factor Authentication disabled.");
//       }
//       setTwoFactorEnabled(checked);
//       updateUser({ ...currentUser, isTwoFactorEnabled: checked });
//       setIsLoadingTwoFac(false);
//     } catch (error) {
//       console.error("2FA toggle error:", error);
//       message.error("Failed to update Two-Factor Authentication setting.");
//     }
//   };

//   const renderSecurityTab = () => (
//     <Card title="Security Settings">
//       <List
//         itemLayout="horizontal"
//         dataSource={[
//           {
//             title: "Two-Factor Authentication",
//             description: "Add an extra layer of security to your account",
//             action: (
//               <Switch
//                 checked={twoFactorEnabled}
//                 onChange={(checked) => handleTwoFactorEnabled(checked)}
//                 loading={isLoadingTwoFac}
//               />
//             ),
//           },
//           {
//             title: "Change Password",
//             description: "Update your password regularly",
//             action: <ChangePassword />,
//           },
//         ]}
//         renderItem={(item) => (
//           <List.Item actions={[item.action]}>
//             <List.Item.Meta title={item.title} description={item.description} />
//           </List.Item>
//         )}
//       />
//     </Card>
//   );

//   const renderNotificationsTab = () => {
//     const [isEnabled, setIsEnabled] = useState(false);
//     const [isUpdating, setIsUpdating] = useState(false);

//     useEffect(() => {
//       if (currentUser?.isNotificationEnabled !== undefined) {
//         setIsEnabled(currentUser?.isNotificationEnabled);
//       }
//     }, [currentUser]);

//     const handleToggle = async (checked) => {
//       setIsUpdating(true);
//       try {
//         await apiRequest.put("/authentication/update-profile", {
//           isNotificationEnabled: checked,
//           email: currentUser.email,
//         });
//         setIsEnabled(checked);
//         message.success(
//           `Notifications ${checked ? "enabled" : "disabled"} successfully`
//         );
//       } catch (err) {
//         message.error("Failed to update notification settings");
//       } finally {
//         setIsUpdating(false);
//       }
//     };

//     return (
//       <Card title="Notification Preferences">
//         <List
//           itemLayout="horizontal"
//           dataSource={[
//             {
//               title: "Email Notifications",
//               description: "Receive updates about your account",
//               action: (
//                 <Switch
//                   checked={isEnabled}
//                   onChange={handleToggle}
//                   loading={isUpdating}
//                 />
//               ),
//             },
//           ]}
//           renderItem={(item) => (
//             <List.Item actions={[item.action]}>
//               <List.Item.Meta
//                 title={item.title}
//                 description={item.description}
//               />
//             </List.Item>
//           )}
//         />
//       </Card>
//     );
//   };

//   const renderLanguageTab = () => (
//     <Card title="Language Settings">
//       <GoogleTranslate2 />
//     </Card>
//   );

//   const renderDevicesTab = () => {
//     const [currentPage, setCurrentPage] = useState(1);
//     const limit = 5;
//     const page = currentPage;

//     const { sessions, isLoading, pagination } = useGetUserSessions(limit, page);

//     if (isLoading) {
//       return (
//         <Card title="Connected Devices">
//           <div className="space-y-4">
//             {[...Array(3)].map((_, i) => (
//               <div
//                 key={i}
//                 className="flex items-center justify-between animate-pulse p-4 border rounded-md"
//               >
//                 <div className="flex-1 space-y-2">
//                   <div className="h-4 bg-gray-300 rounded w-1/2" />
//                   <div className="h-3 bg-gray-200 rounded w-1/3" />
//                 </div>
//                 <div className="h-6 w-16 bg-gray-300 rounded" />
//               </div>
//             ))}
//           </div>
//         </Card>
//       );
//     }

//     return (
//       <Card title="Connected Devices">
//         <List
//           itemLayout="horizontal"
//           dataSource={sessions}
//           locale={{ emptyText: "No active sessions found" }}
//           renderItem={(item) => (
//             <List.Item
//               key={item.id}
//               actions={[
//                 item.isActive ? (
//                   <Badge status="success" text="Active" />
//                 ) : (
//                   <Button type="link" danger>
//                     Remove
//                   </Button>
//                 ),
//               ]}
//             >
//               <List.Item.Meta
//                 title={item.deviceInfo}
//                 description={`IP: ${item.ip} • Expires: ${item.expiresAt} • Last used: ${item.lastUsedAt}`}
//               />
//             </List.Item>
//           )}
//         />
//         <div className="flex justify-end mt-4">
//           <Pagination
//             current={currentPage}
//             pageSize={limit}
//             total={pagination?.total || 0}
//             onChange={(page) => setCurrentPage(page)}
//             showSizeChanger={false}
//           />
//         </div>
//       </Card>
//     );
//   };

//   const renderPropertiesTab = () => {
//     // Active Properties
//     const [activeSearch, setActiveSearch] = useState("");
//     const [activePage, setActivePage] = useState(1);

//     const {
//       properties: activeProperties,
//       pagination: activePagination,
//       isLoading: isActiveLoading,
//     } = useGetUserProperty({
//       statusFilter: "active",
//       search: activeSearch,
//       page: activePage,
//       limit: itemsPerPage,
//     });

//     // Sold Properties
//     const [soldSearch, setSoldSearch] = useState("");
//     const [soldPage, setSoldPage] = useState(1);

//     const {
//       properties: soldProperties,
//       pagination: soldPagination,
//       isLoading: isSoldLoading,
//     } = useGetUserProperty({
//       statusFilter: "sold",
//       search: soldSearch,
//       page: soldPage,
//       limit: itemsPerPage,
//     });

//     // Shared Columns
//     const getColumns = () => [
//       {
//         title: "Title",
//         dataIndex: "name",
//         key: "name",
//       },
//       {
//         title: "Price",
//         dataIndex: "price",
//         key: "price",
//         render: (price) => `${price ? `$${price}` : "N/A"}`,
//       },
//       {
//         title: "Status",
//         dataIndex: "status",
//         key: "status",
//         render: (status) => (
//           <Tag color={status === "approved" ? "green" : "red"}>
//             {status?.toUpperCase()}
//           </Tag>
//         ),
//       },
//       {
//         title: "Actions",
//         key: "actions",
//         render: (_, record) => (
//           <Space wrap>
//             <Button icon={<Rocket size={16} />}>Boost</Button>
//             <Button icon={<Bell size={16} />}>Advertise</Button>
//             <Button icon={<CheckCircle size={16} />}>Mark Sold</Button>
//           </Space>
//         ),
//       },
//     ];
//     const getColumns2 = () => [
//       {
//         title: "Title",
//         dataIndex: "name",
//         key: "name",
//       },
//       {
//         title: "Price",
//         dataIndex: "price",
//         key: "price",
//         render: (price) => `${price ? `$${price}` : "N/A"}`,
//       },
//       {
//         title: "Sale Date",
//         dataIndex: "updatedAt",
//         key: "updatedAt",
//         render: (date) => new Date(date).toLocaleDateString(),
//       },
//     ];

//     return (
//       <Row gutter={[24, 24]}>
//         {/* Active Properties */}
//         <Col xs={24}>
//           <Card
//             title="Active Listings"
//             extra={
//               <Input.Search
//                 placeholder="Search properties..."
//                 value={activeSearch}
//                 onChange={(e) => {
//                   setActiveSearch(e.target.value);
//                   setActivePage(1);
//                 }}
//                 style={{ width: 200 }}
//               />
//             }
//           >
//             {isActiveLoading ? (
//               <Skeleton active />
//             ) : (
//               <Table
//                 columns={getColumns()}
//                 dataSource={activeProperties}
//                 rowKey="id"
//                 pagination={{
//                   current: activePage,
//                   pageSize: itemsPerPage,
//                   total: activePagination.total,
//                   onChange: setActivePage,
//                   showSizeChanger: false,
//                 }}
//                 scroll={{ x: 800 }}
//               />
//             )}
//           </Card>
//         </Col>

//         {/* Sold Properties */}
//         <Col xs={24}>
//           <Card
//             title="Sold Properties"
//             extra={
//               <Input.Search
//                 placeholder="Search sold properties..."
//                 value={soldSearch}
//                 onChange={(e) => {
//                   setSoldSearch(e.target.value);
//                   setSoldPage(1);
//                 }}
//                 style={{ width: 200 }}
//               />
//             }
//           >
//             {isSoldLoading ? (
//               <Skeleton active />
//             ) : (
//               <Table
//                 columns={getColumns2()}
//                 dataSource={soldProperties}
//                 rowKey="id"
//                 pagination={{
//                   current: soldPage,
//                   pageSize: itemsPerPage,
//                   total: soldPagination.total,
//                   onChange: setSoldPage,
//                   showSizeChanger: false,
//                 }}
//                 scroll={{ x: 800 }}
//               />
//             )}
//           </Card>
//         </Col>
//       </Row>
//     );
//   };

//   const renderStatisticsTab = () => (
//     <Row gutter={[24, 24]}>
//       <Col xs={24}>
//         <Card title="Sale Counts">
//           <Row gutter={[16, 16]}>
//             <Col xs={24} sm={8}>
//               <Statistic
//                 title="Total Sold"
//                 value={statistics.sellCounts.totalSold}
//                 valueStyle={{ color: "#52c41a" }}
//                 prefix={<CheckCircle size={20} />}
//               />
//             </Col>
//             <Col xs={24} sm={8}>
//               <Statistic
//                 title="Active Listings"
//                 value={statistics.sellCounts.activeListings}
//                 valueStyle={{ color: "#1890ff" }}
//                 prefix={<Home size={20} />}
//               />
//             </Col>
//             <Col xs={24} sm={8}>
//               <Statistic
//                 title="Boosted Properties"
//                 value={statistics.sellCounts.boostedProperties}
//                 valueStyle={{ color: "#722ed1" }}
//                 prefix={<Rocket size={20} />}
//               />
//             </Col>
//           </Row>
//         </Card>
//       </Col>

//       <Col xs={24}>
//         <Card title="Financial Statistics">
//           <Row gutter={[16, 16]}>
//             <Col xs={24} sm={8}>
//               <Statistic
//                 title="Total Revenue"
//                 value={statistics.financial.totalRevenue}
//                 precision={0}
//                 valueStyle={{ color: "#52c41a" }}
//                 prefix="$"
//               />
//             </Col>
//             <Col xs={24} sm={8}>
//               <Statistic
//                 title="Average Sale Price"
//                 value={statistics.financial.averageSalePrice}
//                 precision={0}
//                 valueStyle={{ color: "#1890ff" }}
//                 prefix="$"
//               />
//             </Col>
//             <Col xs={24} sm={8}>
//               <Statistic
//                 title="Pending Payments"
//                 value={statistics.financial.pendingPayments}
//                 precision={0}
//                 valueStyle={{ color: "#faad14" }}
//                 prefix="$"
//               />
//             </Col>
//           </Row>
//         </Card>
//       </Col>

//       <Col xs={24}>
//         <Card title="Recent Sales">
//           <Table
//             columns={[
//               {
//                 title: "Property",
//                 dataIndex: "title",
//                 key: "title",
//               },
//               {
//                 title: "Sale Price",
//                 dataIndex: "salePrice",
//                 key: "salePrice",
//                 render: (price) => `$${price.toLocaleString()}`,
//               },
//               {
//                 title: "Date",
//                 dataIndex: "date",
//                 key: "date",
//               },
//             ]}
//             dataSource={statistics.sellDetails}
//             rowKey="id"
//             pagination={false}
//             scroll={{ x: 600 }}
//           />
//         </Card>
//       </Col>
//     </Row>
//   );

//   const tabItems = [
//     {
//       key: "profile",
//       label: (
//         <span style={{ display: "flex", alignItems: "center", gap: "8px" }}>
//           <User size={18} />
//           Profile
//         </span>
//       ),
//       children: <UserProfile />,
//     },
//     {
//       key: "security",
//       label: (
//         <span style={{ display: "flex", alignItems: "center", gap: "8px" }}>
//           <Shield size={18} />
//           Security
//         </span>
//       ),
//       children: renderSecurityTab(),
//     },
//     {
//       key: "notifications",
//       label: (
//         <span style={{ display: "flex", alignItems: "center", gap: "8px" }}>
//           <Bell size={18} />
//           Notifications
//         </span>
//       ),
//       children: renderNotificationsTab(),
//     },
//     {
//       key: "language",
//       label: (
//         <span style={{ display: "flex", alignItems: "center", gap: "8px" }}>
//           <GlobeAltIcon className="w-[18px] h-[18px]" />
//           Language
//         </span>
//       ),
//       children: renderLanguageTab(),
//     },
//     {
//       key: "devices",
//       label: (
//         <span style={{ display: "flex", alignItems: "center", gap: "8px" }}>
//           <DevicePhoneMobileIcon className="w-[18px] h-[18px]" />
//           Devices
//         </span>
//       ),
//       children: renderDevicesTab(),
//     },
//     {
//       key: "packages",
//       label: (
//         <span style={{ display: "flex", alignItems: "center", gap: "8px" }}>
//           <CreditCard size={18} />
//           Packages
//         </span>
//       ),
//       children: (
//         <Packages
//           currentUser={currentUser}
//           updateUser={updateUser}
//           apiPackages={apiPackages}
//           isPlansLoading={isPlansLoading}
//           error={error}
//         />
//       ),
//     },
//     {
//       key: "properties",
//       label: (
//         <span style={{ display: "flex", alignItems: "center", gap: "8px" }}>
//           <Home size={18} />
//           My Properties
//         </span>
//       ),
//       children: <PropertiesTab />,
//     },
//     {
//       key: "statistics",
//       label: (
//         <span style={{ display: "flex", alignItems: "center", gap: "8px" }}>
//           <BarChart size={18} />
//           Statistics
//         </span>
//       ),
//       children: renderStatisticsTab(),
//     },
//   ];

//   return (
//     <div
//       style={{
//         minHeight: "100vh",
//         backgroundColor: "#f5f5f5",
//         padding: "24px 0",
//       }}
//     >
//       <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 16px" }}>
//         <Card>
//           <div style={{ marginBottom: 24 }}>
//             <Title level={2} style={{ color: "#1e498c", margin: 0 }}>
//               Settings
//             </Title>
//             <Text type="secondary">
//               Manage your account settings and preferences
//             </Text>
//           </div>

//           <Tabs
//             activeKey={activeTab}
//             onChange={setActiveTab}
//             items={tabItems}
//             tabPosition="left"
//             style={{ minHeight: 400 }}
//           />
//         </Card>

//         {/* <Modal
//           title={actionType === "stopBoost" ? "Stop Boost" : "Mark as Sold"}
//           open={showActionModal}
//           onCancel={() => setShowActionModal(false)}
//           footer={[
//             <Button key="cancel" onClick={() => setShowActionModal(false)}>
//               Cancel
//             </Button>,
//             <Button
//               key="confirm"
//               type="primary"
//               danger
//               loading={isPlansLoading}
//               onClick={confirmPropertyAction}
//             >
//               Confirm
//             </Button>,
//           ]}
//         >
//           <p>
//             Are you sure you want to{" "}
//             {actionType === "stopBoost" ? "stop boosting" : "mark as sold"} the
//             property "
//             {activeProperties.find((p) => p.id === selectedProperty)?.title}"?
//           </p>
//         </Modal> */}
//       </div>
//     </div>
//   );
// };

// export default Settings;
import React, { useEffect, useState } from "react";
import {
  DevicePhoneMobileIcon,
  GlobeAltIcon,
} from "@heroicons/react/24/outline";
import {
  Badge,
  Button,
  Card,
  Col,
  Input,
  List,
  message,
  Pagination,
  Row,
  Skeleton,
  Space,
  Statistic,
  Switch,
  Table,
  Tabs,
  Tag,
  Typography,
} from "antd";
import {
  BarChart,
  Bell,
  CheckCircle,
  CreditCard,
  Home,
  Rocket,
  Shield,
  User,
} from "lucide-react";
import { AuthContext } from "../../../context/AuthContext";
import useGetRolePack from "../../../shared/hooks/useGetRolePack";
import ChangePassword from "../ChangePassword";
import GoogleTranslate2 from "./GoogleTranslate2";
import UserProfile from "./UserProfile";
import Packages from "./Packages";
import useGetUserSessions from "../../../shared/hooks/useGetUserSessions";
import useGetUserProperty from "../../../shared/hooks/useGetUserProperty";
import apiRequest from "../../../lib/apiRequest";
import PropertiesTab from "./PropertiesTab";
import { useSearchParams } from "react-router-dom";

const { Title, Text } = Typography;

const Settings = () => {
  const [searchParams] = useSearchParams();
  const activeTabParam = searchParams.get("active_tab");
  const [activeTab, setActiveTab] = useState(activeTabParam || "profile");
  const { currentUser, updateUser } = React.useContext(AuthContext);

  const [showActionModal, setShowActionModal] = useState(false);
  const [twoFactorEnabled, setTwoFactorEnabled] = useState(
    currentUser?.isTwoFactorEnabled || false
  );
  const [actionType, setActionType] = useState("");
  const {
    packages: apiPackages,
    isLoading: isPlansLoading,
    error,
  } = useGetRolePack();

  // Properties states
  const [isLoadingTwoFac, setIsLoadingTwoFac] = useState(false);

  const itemsPerPage = 5;

  // Static statistics
  const statistics = {
    sellCounts: { totalSold: 5, activeListings: 5, boostedProperties: 0 },
    financial: {
      totalRevenue: 2500000,
      averageSalePrice: 500000,
      pendingPayments: 150000,
    },
    sellDetails: [
      {
        id: "s1",
        title: "Suburban House",
        salePrice: 600000,
        date: "2025-05-15",
      },
      { id: "s2", title: "City Loft", salePrice: 400000, date: "2025-04-20" },
      {
        id: "s3",
        title: "Lake Cottage",
        salePrice: 350000,
        date: "2025-03-10",
      },
    ],
  };

  const handleTwoFactorEnabled = async (checked) => {
    setIsLoadingTwoFac(true);
    try {
      if (checked) {
        await apiRequest.post("/authentication/setup-2fa");
        message.success("Two-Factor Authentication enabled.");
      } else {
        await apiRequest.post("/authentication/remove-2fa");
        message.success("Two-Factor Authentication disabled.");
      }
      setTwoFactorEnabled(checked);
      updateUser({ ...currentUser, isTwoFactorEnabled: checked });
      setIsLoadingTwoFac(false);
    } catch (error) {
      console.error("2FA toggle error:", error);
      message.error("Failed to update Two-Factor Authentication setting.");
    }
  };

  const renderSecurityTab = () => (
    <Card
      title="Security Settings"
      style={{ borderRadius: "6px", border: "1px solid #E0E0E0" }}
    >
      <List
        itemLayout="horizontal"
        dataSource={[
          {
            title: "Two-Factor Authentication",
            description: "Add an extra layer of security to your account",
            action: (
              <Switch
                checked={twoFactorEnabled}
                onChange={(checked) => handleTwoFactorEnabled(checked)}
                loading={isLoadingTwoFac}
              />
            ),
          },
          {
            title: "Change Password",
            description: "Update your password regularly",
            action: <ChangePassword />,
          },
        ]}
        renderItem={(item) => (
          <List.Item actions={[item.action]}>
            <List.Item.Meta title={item.title} description={item.description} />
          </List.Item>
        )}
      />
    </Card>
  );

  const renderNotificationsTab = () => {
    const [isEnabled, setIsEnabled] = useState(false);
    const [isUpdating, setIsUpdating] = useState(false);

    useEffect(() => {
      if (currentUser?.isNotificationEnabled !== undefined) {
        setIsEnabled(currentUser?.isNotificationEnabled);
      }
    }, [currentUser]);

    const handleToggle = async (checked) => {
      setIsUpdating(true);
      try {
        await apiRequest.put("/authentication/update-profile", {
          isNotificationEnabled: checked,
          email: currentUser.email,
        });
        setIsEnabled(checked);
        message.success(
          `Notifications ${checked ? "enabled" : "disabled"} successfully`
        );
      } catch (err) {
        message.error("Failed to update notification settings");
      } finally {
        setIsUpdating(false);
      }
    };

    return (
      <Card
        title="Notification Preferences"
        style={{ borderRadius: "6px", border: "1px solid #E0E0E0" }}
      >
        <List
          itemLayout="horizontal"
          dataSource={[
            {
              title: "Email Notifications",
              description: "Receive updates about your account",
              action: (
                <Switch
                  checked={isEnabled}
                  onChange={handleToggle}
                  loading={isUpdating}
                />
              ),
            },
          ]}
          renderItem={(item) => (
            <List.Item actions={[item.action]}>
              <List.Item.Meta
                title={item.title}
                description={item.description}
              />
            </List.Item>
          )}
        />
      </Card>
    );
  };

  const renderLanguageTab = () => (
    <Card
      title="Language Settings"
      style={{ borderRadius: "6px", border: "1px solid #E0E0E0" }}
    >
      <GoogleTranslate2 />
    </Card>
  );

  const renderDevicesTab = () => {
    const [currentPage, setCurrentPage] = useState(1);
    const limit = 5;
    const page = currentPage;

    const { sessions, isLoading, pagination } = useGetUserSessions(limit, page);

    if (isLoading) {
      return (
        <Card
          title="Connected Devices"
          style={{ borderRadius: "6px", border: "1px solid #E0E0E0" }}
        >
          <div className="space-y-4">
            {[...Array(3)].map((_, i) => (
              <div
                key={i}
                className="flex items-center justify-between animate-pulse p-4 border rounded-md"
              >
                <div className="flex-1 space-y-2">
                  <div className="h-4 bg-gray-200 rounded w-1/2" />
                  <div className="h-3 bg-gray-200 rounded w-1/3" />
                </div>
                <div className="h-6 w-16 bg-gray-200 rounded" />
              </div>
            ))}
          </div>
        </Card>
      );
    }

    return (
      <Card
        title="Connected Devices"
        style={{ borderRadius: "6px", border: "1px solid #E0E0E0" }}
      >
        <List
          itemLayout="horizontal"
          dataSource={sessions}
          locale={{ emptyText: "No active sessions found" }}
          renderItem={(item) => (
            <List.Item
              key={item.id}
              actions={[
                item.isActive ? (
                  <Badge status="success" text="Active" />
                ) : (
                  <Button type="link" danger>
                    Remove
                  </Button>
                ),
              ]}
            >
              <List.Item.Meta
                title={item.deviceInfo}
                description={`IP: ${item.ip} • Expires: ${item.expiresAt} • Last used: ${item.lastUsedAt}`}
              />
            </List.Item>
          )}
        />
        <div className="flex justify-end mt-4">
          <Pagination
            current={currentPage}
            pageSize={limit}
            total={pagination?.total || 0}
            onChange={(page) => setCurrentPage(page)}
            showSizeChanger={false}
          />
        </div>
      </Card>
    );
  };

  const renderPropertiesTab = () => {
    // Active Properties
    const [activeSearch, setActiveSearch] = useState("");
    const [activePage, setActivePage] = useState(1);

    const {
      properties: activeProperties,
      pagination: activePagination,
      isLoading: isActiveLoading,
    } = useGetUserProperty({
      statusFilter: "active",
      search: activeSearch,
      page: activePage,
      limit: itemsPerPage,
    });

    // Sold Properties
    const [soldSearch, setSoldSearch] = useState("");
    const [soldPage, setSoldPage] = useState(1);

    const {
      properties: soldProperties,
      pagination: soldPagination,
      isLoading: isSoldLoading,
    } = useGetUserProperty({
      statusFilter: "sold",
      search: soldSearch,
      page: soldPage,
      limit: itemsPerPage,
    });

    // Shared Columns
    const getColumns = () => [
      {
        title: "Title",
        dataIndex: "name",
        key: "name",
      },
      {
        title: "Price",
        dataIndex: "price",
        key: "price",
        render: (price) => `${price ? `$${price}` : "N/A"}`,
      },
      {
        title: "Status",
        dataIndex: "status",
        key: "status",
        render: (status) => (
          <Tag color={status === "approved" ? "green" : "red"}>
            {status?.toUpperCase()}
          </Tag>
        ),
      },
      {
        title: "Actions",
        key: "actions",
        render: (_, record) => (
          <Space wrap>
            <Button icon={<Rocket size={16} />}>Boost</Button>
            <Button icon={<Bell size={16} />}>Advertise</Button>
            <Button icon={<CheckCircle size={16} />}>Mark Sold</Button>
          </Space>
        ),
      },
    ];
    const getColumns2 = () => [
      {
        title: "Title",
        dataIndex: "name",
        key: "name",
      },
      {
        title: "Price",
        dataIndex: "price",
        key: "price",
        render: (price) => `${price ? `$${price}` : "N/A"}`,
      },
      {
        title: "Sale Date",
        dataIndex: "updatedAt",
        key: "updatedAt",
        render: (date) => new Date(date).toLocaleDateString(),
      },
    ];

    return (
      <Row gutter={[24, 24]}>
        {/* Active Properties */}
        <Col xs={24}>
          <Card
            title="Active Listings"
            extra={
              <Input.Search
                placeholder="Search properties..."
                value={activeSearch}
                onChange={(e) => {
                  setActiveSearch(e.target.value);
                  setActivePage(1);
                }}
                style={{ width: 200 }}
              />
            }
            style={{ borderRadius: "6px", border: "1px solid #E0E0E0" }}
          >
            {isActiveLoading ? (
              <Skeleton active />
            ) : (
              <Table
                columns={getColumns()}
                dataSource={activeProperties}
                rowKey="id"
                pagination={{
                  current: activePage,
                  pageSize: itemsPerPage,
                  total: activePagination.total,
                  onChange: setActivePage,
                  showSizeChanger: false,
                }}
                scroll={{ x: 800 }}
              />
            )}
          </Card>
        </Col>

        {/* Sold Properties */}
        <Col xs={24}>
          <Card
            title="Sold Properties"
            extra={
              <Input.Search
                placeholder="Search sold properties..."
                value={soldSearch}
                onChange={(e) => {
                  setSoldSearch(e.target.value);
                  setSoldPage(1);
                }}
                style={{ width: 200 }}
              />
            }
            style={{ borderRadius: "6px", border: "1px solid #E0E0E0" }}
          >
            {isSoldLoading ? (
              <Skeleton active />
            ) : (
              <Table
                columns={getColumns2()}
                dataSource={soldProperties}
                rowKey="id"
                pagination={{
                  current: soldPage,
                  pageSize: itemsPerPage,
                  total: soldPagination.total,
                  onChange: setSoldPage,
                  showSizeChanger: false,
                }}
                scroll={{ x: 800 }}
              />
            )}
          </Card>
        </Col>
      </Row>
    );
  };

  const renderStatisticsTab = () => (
    <Row gutter={[24, 24]}>
      <Col xs={24}>
        <Card
          title="Sale Counts"
          style={{ borderRadius: "6px", border: "1px solid #E0E0E0" }}
        >
          <Row gutter={[16, 16]}>
            <Col xs={24} sm={8}>
              <Statistic
                title="Total Sold"
                value={statistics.sellCounts.totalSold}
                valueStyle={{ color: "#52c41a" }}
                prefix={<CheckCircle size={20} />}
              />
            </Col>
            <Col xs={24} sm={8}>
              <Statistic
                title="Active Listings"
                value={statistics.sellCounts.activeListings}
                valueStyle={{ color: "#1890ff" }}
                prefix={<Home size={20} />}
              />
            </Col>
            <Col xs={24} sm={8}>
              <Statistic
                title="Boosted Properties"
                value={statistics.sellCounts.boostedProperties}
                valueStyle={{ color: "#722ed1" }}
                prefix={<Rocket size={20} />}
              />
            </Col>
          </Row>
        </Card>
      </Col>

      <Col xs={24}>
        <Card
          title="Financial Statistics"
          style={{ borderRadius: "6px", border: "1px solid #E0E0E0" }}
        >
          <Row gutter={[16, 16]}>
            <Col xs={24} sm={8}>
              <Statistic
                title="Total Revenue"
                value={statistics.financial.totalRevenue}
                precision={0}
                valueStyle={{ color: "#52c41a" }}
                prefix="$"
              />
            </Col>
            <Col xs={24} sm={8}>
              <Statistic
                title="Average Sale Price"
                value={statistics.financial.averageSalePrice}
                precision={0}
                valueStyle={{ color: "#1890ff" }}
                prefix="$"
              />
            </Col>
            <Col xs={24} sm={8}>
              <Statistic
                title="Pending Payments"
                value={statistics.financial.pendingPayments}
                precision={0}
                valueStyle={{ color: "#faad14" }}
                prefix="$"
              />
            </Col>
          </Row>
        </Card>
      </Col>

      <Col xs={24}>
        <Card
          title="Recent Sales"
          style={{ borderRadius: "6px", border: "1px solid #E0E0E0" }}
        >
          <Table
            columns={[
              {
                title: "Property",
                dataIndex: "title",
                key: "title",
              },
              {
                title: "Sale Price",
                dataIndex: "salePrice",
                key: "salePrice",
                render: (price) => `$${price.toLocaleString()}`,
              },
              {
                title: "Date",
                dataIndex: "date",
                key: "date",
              },
            ]}
            dataSource={statistics.sellDetails}
            rowKey="id"
            pagination={false}
            scroll={{ x: 600 }}
          />
        </Card>
      </Col>
    </Row>
  );

  const tabItems = [
    {
      key: "profile",
      label: (
        <span style={{ display: "flex", alignItems: "center", gap: "8px" }}>
          <User size={18} />
          Profile
        </span>
      ),
      children: <UserProfile />,
    },
    {
      key: "security",
      label: (
        <span style={{ display: "flex", alignItems: "center", gap: "8px" }}>
          <Shield size={18} />
          Security
        </span>
      ),
      children: renderSecurityTab(),
    },
    {
      key: "notifications",
      label: (
        <span style={{ display: "flex", alignItems: "center", gap: "8px" }}>
          <Bell size={18} />
          Notifications
        </span>
      ),
      children: renderNotificationsTab(),
    },
    {
      key: "language",
      label: (
        <span style={{ display: "flex", alignItems: "center", gap: "8px" }}>
          <GlobeAltIcon className="w-[18px] h-[18px]" />
          Language
        </span>
      ),
      children: renderLanguageTab(),
    },
    {
      key: "devices",
      label: (
        <span style={{ display: "flex", alignItems: "center", gap: "8px" }}>
          <DevicePhoneMobileIcon className="w-[18px] h-[18px]" />
          Devices
        </span>
      ),
      children: renderDevicesTab(),
    },
    {
      key: "packages",
      label: (
        <span style={{ display: "flex", alignItems: "center", gap: "8px" }}>
          <CreditCard size={18} />
          Packages
        </span>
      ),
      children: (
        <Packages
          currentUser={currentUser}
          updateUser={updateUser}
          apiPackages={apiPackages}
          isPlansLoading={isPlansLoading}
          error={error}
        />
      ),
    },
    {
      key: "properties",
      label: (
        <span style={{ display: "flex", alignItems: "center", gap: "8px" }}>
          <Home size={18} />
          My Properties
        </span>
      ),
      children: <PropertiesTab />,
    },
    {
      key: "statistics",
      label: (
        <span style={{ display: "flex", alignItems: "center", gap: "8px" }}>
          <BarChart size={18} />
          Statistics
        </span>
      ),
      children: renderStatisticsTab(),
    },
  ];

  return (
    <div
      style={{
        minHeight: "100vh",
        backgroundColor: "#f5f5f5",
        padding: "24px 0",
      }}
      className="min-h-screen "
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <Card style={{ borderRadius: "6px", border: "1px solid #E0E0E0" }}>
          <div className="mb-6">
            <Title level={2} style={{ color: "#2C3E50", margin: 0 }}>
              Settings
            </Title>
            <Text style={{ color: "#7F8C8D" }}>
              Manage your account settings and preferences
            </Text>
          </div>

          <Tabs
            activeKey={activeTab}
            onChange={setActiveTab}
            items={tabItems}
            tabPosition={window.innerWidth < 640 ? "top" : "left"}
            style={{ minHeight: 400 }}
            className="flex flex-col sm:flex-row"
          />
        </Card>
      </div>
    </div>
  );
};

export default Settings;
