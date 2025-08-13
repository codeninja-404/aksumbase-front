// // // import React, { useState, useContext } from "react";
// // // import { Link, Outlet, useLocation } from "react-router-dom";
// // // import {
// // //   HomeIcon,
// // //   ShieldCheckIcon,
// // //   UserGroupIcon,
// // //   MegaphoneIcon,
// // //   EnvelopeIcon,
// // //   ChartBarIcon,
// // //   WrenchScrewdriverIcon,
// // //   Cog6ToothIcon,
// // // } from "@heroicons/react/24/outline";
// // // import { AuthContext } from "../context/AuthContext";
// // // import { PaperClipIcon } from "@heroicons/react/24/solid";
// // // import { List, ShoppingBasket } from "lucide-react";

// // // const AdminLayout = () => {
// // //   const { currentUser } = useContext(AuthContext);
// // //   const location = useLocation();
// // //   const [isSidebarOpen, setIsSidebarOpen] = useState(true);

// // //   const navigation = [
// // //     { name: "Dashboard", href: "/admin", icon: HomeIcon },
// // //     {
// // //       name: "Content Moderation",
// // //       href: "/admin/moderation",
// // //       icon: ShieldCheckIcon,
// // //     },
// // //     {
// // //       name: "Listings & Profiles",
// // //       href: "/admin/listings",
// // //       icon: UserGroupIcon,
// // //     },
// // //     { name: "Advertising", href: "/admin/advertising", icon: MegaphoneIcon },
// // //     { name: "Newsletter", href: "/admin/newsletter", icon: EnvelopeIcon },
// // //     { name: "Analytics", href: "/admin/analytics", icon: ChartBarIcon },
// // //     { name: "Security", href: "/admin/security", icon: ShieldCheckIcon },
// // //     { name: "Tools", href: "/admin/tools", icon: WrenchScrewdriverIcon },
// // //     { name: "Settings", href: "/admin/settings", icon: Cog6ToothIcon },
// // //     { name: "User Management", href: "/admin/users", icon: UserGroupIcon },
// // //     { name: "Press Management", href: "/admin/press", icon: PaperClipIcon },
// // //     {
// // //       name: "Market Analysis",
// // //       href: "/admin/marketanalysis",
// // //       icon: ShoppingBasket,
// // //     },
// // //     {
// // //       name: "Blog Management",
// // //       href: "/admin/blogmanagement",
// // //       icon: List,
// // //     },
// // //   ];

// // //   const displayName =
// // //     currentUser?.displayName ||
// // //     currentUser?.username ||
// // //     currentUser?.email?.split("@")[0] ||
// // //     "Guest User";

// // //   const avatarUrl = currentUser?.photoURL || currentUser?.avatar;

// // //   return (
// // //     <div className="flex min-h-screen bg-gray-100">
// // //       {/* Sidebar */}
// // //       <div
// // //         className={`${
// // //           isSidebarOpen ? "w-64" : "w-20"
// // //         } fixed inset-y-0 left-0 z-50 bg-gray-900 transition-all duration-300 ease-in-out`}
// // //       >
// // //         <div className="flex h-16 items-center justify-between px-4">
// // //           {isSidebarOpen ? (
// // //             <Link to="/admin" className="flex items-center space-x-2">
// // //               <span className="text-xl font-bold text-white">AksumBase</span>
// // //             </Link>
// // //           ) : (
// // //             <Link
// // //               to="/admin"
// // //               className="flex items-center justify-center w-full"
// // //             >
// // //               <span className="text-xl font-bold text-white">AB</span>
// // //             </Link>
// // //           )}
// // //           <button
// // //             onClick={() => setIsSidebarOpen(!isSidebarOpen)}
// // //             className="text-gray-400 hover:text-white focus:outline-none"
// // //           >
// // //             <svg
// // //               className="h-6 w-6"
// // //               fill="none"
// // //               viewBox="0 0 24 24"
// // //               stroke="currentColor"
// // //             >
// // //               {isSidebarOpen ? (
// // //                 <path
// // //                   strokeLinecap="round"
// // //                   strokeLinejoin="round"
// // //                   strokeWidth={2}
// // //                   d="M11 19l-7-7 7-7m8 14l-7-7 7-7"
// // //                 />
// // //               ) : (
// // //                 <path
// // //                   strokeLinecap="round"
// // //                   strokeLinejoin="round"
// // //                   strokeWidth={2}
// // //                   d="M13 5l7 7-7 7M5 5l7 7-7 7"
// // //                 />
// // //               )}
// // //             </svg>
// // //           </button>
// // //         </div>
// // //         <nav className="flex-1 px-2 py-4 space-y-1">
// // //           {navigation.map((item) => {
// // //             const isActive = location.pathname === item.href;
// // //             return (
// // //               <Link
// // //                 key={item.name}
// // //                 to={item.href}
// // //                 className={`flex items-center px-4 py-2 text-sm font-medium rounded-md ${
// // //                   isActive
// // //                     ? "bg-gray-800 text-white"
// // //                     : "text-gray-300 hover:bg-gray-700 hover:text-white"
// // //                 }`}
// // //               >
// // //                 <item.icon className="h-5 w-5 mr-3" />
// // //                 {isSidebarOpen && <span>{item.name}</span>}
// // //               </Link>
// // //             );
// // //           })}
// // //         </nav>
// // //       </div>

// // //       {/* Main Content */}
// // //       <div
// // //         className={`flex-1 ${
// // //           isSidebarOpen ? "ml-64" : "ml-20"
// // //         } transition-all duration-300 ease-in-out`}
// // //       >
// // //         <div className="sticky top-0 z-40 flex h-16 shrink-0 items-center gap-x-4 border-b border-gray-200 bg-white px-4 shadow-sm">
// // //           <div className="flex flex-1 gap-x-4 self-stretch">
// // //             <div className="flex flex-1">
// // //               <h1 className="text-xl font-semibold text-gray-900">
// // //                 {navigation.find((item) => item.href === location.pathname)
// // //                   ?.name || "Dashboard"}
// // //               </h1>
// // //             </div>
// // //             <div className="flex items-center gap-x-4">
// // //               <div className="flex items-center gap-x-4">
// // //                 <img
// // //                   className="h-8 w-8 rounded-full bg-gray-50"
// // //                   src={avatarUrl}
// // //                   alt=""
// // //                 />
// // //                 <span className="text-sm font-semibold leading-6 text-gray-900">
// // //                   {displayName}
// // //                 </span>
// // //               </div>
// // //             </div>
// // //           </div>
// // //         </div>
// // //         <main className="py-6">
// // //           <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
// // //             <Outlet />
// // //           </div>
// // //         </main>
// // //       </div>
// // //     </div>
// // //   );
// // // };

// // // export default AdminLayout;

// // import React, { useState, useContext } from "react";
// // import { Link, Outlet, useLocation } from "react-router-dom";
// // import {
// //   HomeIcon,
// //   ShieldCheckIcon,
// //   UserGroupIcon,
// //   MegaphoneIcon,
// //   EnvelopeIcon,
// //   ChartBarIcon,
// //   WrenchScrewdriverIcon,
// //   Cog6ToothIcon,
// // } from "@heroicons/react/24/outline";
// // import { AuthContext } from "../context/AuthContext";
// // import { PaperClipIcon } from "@heroicons/react/24/solid";
// // import { List, LucideHammer, ShoppingBasket } from "lucide-react";

// // const AdminLayout = () => {
// //   const { currentUser } = useContext(AuthContext);
// //   const location = useLocation();
// //   const [isSidebarOpen, setIsSidebarOpen] = useState(true);

// //   const navigation = [
// //     { name: "Dashboard", href: "/admin", icon: HomeIcon },
// //     {
// //       name: "Content Moderation",
// //       href: "/admin/moderation",
// //       icon: ShieldCheckIcon,
// //     },
// //     {
// //       name: "Listings & Profiles",
// //       href: "/admin/listings",
// //       icon: UserGroupIcon,
// //     },
// //     { name: "Advertising", href: "/admin/advertising", icon: MegaphoneIcon },
// //     { name: "Newsletter", href: "/admin/newsletter", icon: EnvelopeIcon },
// //     { name: "Analytics", href: "/admin/analytics", icon: ChartBarIcon },
// //     { name: "Security", href: "/admin/security", icon: ShieldCheckIcon },
// //     { name: "Tools", href: "/admin/tools", icon: WrenchScrewdriverIcon },
// //     { name: "Settings", href: "/admin/settings", icon: Cog6ToothIcon },
// //     { name: "User Management", href: "/admin/users", icon: UserGroupIcon },
// //     { name: "Press Management", href: "/admin/press", icon: PaperClipIcon },
// //     {
// //       name: "Market Analysis",
// //       href: "/admin/marketanalysis",
// //       icon: ShoppingBasket,
// //     },
// //     {
// //       name: "Sell Tips",
// //       href: "/admin/selltipsmanagement",
// //       icon: ShoppingBasket,
// //     },
// //     {
// //       name: "Byuing Guide",
// //       href: "/admin/buyingguidemanagement",
// //       icon: ShoppingBasket,
// //     },
// //     {
// //       name: "Market Insights",
// //       href: "/admin/marketinsightsmanagement",
// //       icon: ShoppingBasket,
// //     },
// //     {
// //       name: "Blog Management",
// //       href: "/admin/blogmanagement",
// //       icon: List,
// //     },
// //      {
// //       name: "CMS Menu",
// //       href: "/admin/cmsmenu",
// //       icon: List,
// //     },
// //     // {
// //     //   name: "Node Configuration",
// //     //   href: "/admin/configuration",
// //     //   icon: LucideHammer,
// //     // },
// //   ];

// //   const displayName =
// //     currentUser?.displayName ||
// //     currentUser?.username ||
// //     currentUser?.email?.split("@")[0] ||
// //     "Guest User";

// //   const avatarUrl = currentUser?.photoURL || currentUser?.avatar;

// //   return (
// //     <div className="flex min-h-screen bg-gray-100">
// //       {/* Sidebar */}
// //       <div
// //         className={`${
// //           isSidebarOpen ? "w-64" : "w-20"
// //         } fixed inset-y-0 left-0 z-50 bg-gray-900 transition-all duration-300 ease-in-out`}
// //       >
// //         <div className="flex h-16 items-center justify-between px-4">
// //           {isSidebarOpen ? (
// //             <Link to="/admin" className="flex items-center space-x-2">
// //               <span className="text-xl font-bold text-white">AksumBase</span>
// //             </Link>
// //           ) : (
// //             <Link
// //               to="/admin"
// //               className="flex items-center justify-center w-full"
// //             >
// //               <span className="text-xl font-bold text-white">AB</span>
// //             </Link>
// //           )}
// //           <button
// //             onClick={() => setIsSidebarOpen(!isSidebarOpen)}
// //             className="text-gray-400 hover:text-white focus:outline-none"
// //           >
// //             <svg
// //               className="h-6 w-6"
// //               fill="none"
// //               viewBox="0 0 24 24"
// //               stroke="currentColor"
// //             >
// //               {isSidebarOpen ? (
// //                 <path
// //                   strokeLinecap="round"
// //                   strokeLinejoin="round"
// //                   strokeWidth={2}
// //                   d="M11 19l-7-7 7-7m8 14l-7-7 7-7"
// //                 />
// //               ) : (
// //                 <path
// //                   strokeLinecap="round"
// //                   strokeLinejoin="round"
// //                   strokeWidth={2}
// //                   d="M13 5l7 7-7 7M5 5l7 7-7 7"
// //                 />
// //               )}
// //             </svg>
// //           </button>
// //         </div>
// //         <nav className="flex-1 px-2 py-4 space-y-1">
// //           {navigation.map((item) => {
// //             const isActive = location.pathname === item.href;
// //             return (
// //               <Link
// //                 key={item.name}
// //                 to={item.href}
// //                 className={`flex items-center px-4 py-2 text-sm font-medium rounded-md ${
// //                   isActive
// //                     ? "bg-gray-800 text-white"
// //                     : "text-gray-300 hover:bg-gray-700 hover:text-white"
// //                 }`}
// //               >
// //                 <item.icon className="h-5 w-5 mr-3" />
// //                 {isSidebarOpen && <span>{item.name}</span>}
// //               </Link>
// //             );
// //           })}
// //         </nav>
// //       </div>

// //       {/* Main Content */}
// //       <div
// //         className={`flex-1 ${
// //           isSidebarOpen ? "ml-64" : "ml-20"
// //         } transition-all duration-300 ease-in-out`}
// //       >
// //         <div className="sticky top-0 z-40 flex h-16 shrink-0 items-center gap-x-4 border-b border-gray-200 bg-white px-4 shadow-sm">
// //           <div className="flex flex-1 gap-x-4 self-stretch">
// //             <div className="flex flex-1">
// //               <h1 className="text-xl font-semibold text-gray-900  flex justify-center items-center">
// //                 {navigation.find((item) => item.href === location.pathname)
// //                   ?.name || "Dashboard"}
// //               </h1>
// //             </div>
// //            {/* User Info */}
// //             <div className="flex items-center gap-x-4">
// //               <div className="flex items-center gap-x-4">
// //                 <img
// //                   className="h-8 w-8 rounded-full bg-gray-50"
// //                   src={avatarUrl}
// //                   alt=""
// //                 />
// //                 <span className="text-sm font-semibold leading-6 text-gray-900">
// //                   {displayName}
// //                 </span>
// //               </div>
// //             </div>
// //           </div>
// //         </div>
// //         <main className="py-6">
// //           <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
// //             <Outlet />
// //           </div>
// //         </main>
// //       </div>
// //     </div>
// //   );
// // };

// // export default AdminLayout;
// import React from "react";

// import {
//   HomeOutlined as BackHomeOutlined,
//   BarChartOutlined,
//   DollarCircleFilled,
//   FileTextOutlined,
//   HomeOutlined,
//   LogoutOutlined,
//   MailOutlined,
//   MenuFoldOutlined,
//   MenuUnfoldOutlined,
//   PaperClipOutlined,
//   SafetyOutlined,
//   SettingOutlined,
//   ShoppingOutlined,
//   SoundOutlined,
//   TeamOutlined,
// } from "@ant-design/icons";
// import {
//   Avatar,
//   Button,
//   Layout,
//   Menu,
//   Space,
//   Typography,
//   theme as antdTheme,
// } from "antd";
// import { Lamp, List } from "lucide-react";
// import { useContext, useState } from "react";
// import { Link, Outlet, useLocation, useNavigate } from "react-router-dom";
// import { AuthContext } from "../context/AuthContext";
// import useScrollToTop from "../hooks/useScrollToTop";
// import apiRequest from "../lib/apiRequest";

// const { Header, Sider, Content } = Layout;
// const { Title, Text } = Typography;

// const AdminLayout = () => {
//   useScrollToTop();
//   const { currentUser, logout } = useContext(AuthContext);
//   const location = useLocation();
//   const navigate = useNavigate();
//   const [collapsed, setCollapsed] = useState(false);
//   const {
//     token: { colorBgContainer },
//   } = antdTheme.useToken();

//   const handleLogout = async () => {
//     try {
//       await apiRequest.post("/auth/logout");
//       logout();
//       localStorage.removeItem("token");
//       localStorage.removeItem("user");
//       navigate("/");
//     } catch (error) {
//       console.error("Logout error:", error);
//       logout();
//       localStorage.removeItem("token");
//       localStorage.removeItem("user");
//       localStorage.removeItem("bookmarks");
//       navigate("/");
//     }
//   };

//   const handleBackToHome = () => {
//     navigate("/");
//   };

//   const displayName =
//     currentUser?.displayName ||
//     currentUser?.username ||
//     currentUser?.email?.split("@")[0] ||
//     "Guest User";

//   const avatarUrl = currentUser?.photoURL || currentUser?.avatar;

//   const menuItems = [
//     {
//       key: "/admin",
//       icon: <HomeOutlined />,
//       label: <Link to="/admin">Dashboard</Link>,
//     },
//     {
//       key: "/admin/moderation",
//       icon: <SafetyOutlined />,
//       label: <Link to="/admin/moderation">Content Moderation</Link>,
//     },
//     {
//       key: "/admin/users-sessions",
//       icon: <Lamp size={15} />,
//       label: <Link to="/admin/users-sessions">Users Sessions</Link>,
//     },
//     {
//       key: "/admin/listings",
//       icon: <TeamOutlined />,
//       label: <Link to="/admin/listings">Listings & Profiles</Link>,
//     },
//     {
//       key: "/admin/role-package-transaction",
//       icon: <DollarCircleFilled />,
//       label: (
//         <Link to="/admin/role-package-transaction">Package Transactions</Link>
//       ),
//     },
//     {
//       key: "/admin/advertising",
//       icon: <SoundOutlined />,
//       label: <Link to="/admin/advertising">Advertising</Link>,
//     },
//     {
//       key: "/admin/newsletter",
//       icon: <MailOutlined />,
//       label: <Link to="/admin/newsletter">Newsletter</Link>,
//     },
//     {
//       key: "/admin/analytics",
//       icon: <BarChartOutlined />,
//       label: <Link to="/admin/analytics">Analytics</Link>,
//     },
//     {
//       key: "/admin/security",
//       icon: <SafetyOutlined />,
//       label: <Link to="/admin/security">Security</Link>,
//     },
//     // {
//     //   key: "/admin/tools",
//     //   icon: <ToolOutlined />,
//     //   label: <Link to="/admin/tools">Tools</Link>,
//     // },
//     {
//       key: "/admin/settings",
//       icon: <SettingOutlined />,
//       label: <Link to="/admin/settings">Settings</Link>,
//     },
//     // {
//     //   key: "/admin/users",
//     //   icon: <UserOutlined />,
//     //   label: <Link to="/admin/users">User Management</Link>,
//     // },
//     {
//       key: "/admin/press",
//       icon: <PaperClipOutlined />,
//       label: <Link to="/admin/press">Press Management</Link>,
//     },
//     {
//       key: "/admin/marketanalysis",
//       icon: <ShoppingOutlined />,
//       label: <Link to="/admin/marketanalysis">Market Analysis</Link>,
//     },
//     {
//       key: "/admin/blogmanagement",
//       icon: <FileTextOutlined />,
//       label: <Link to="/admin/blogmanagement">Blog Management</Link>,
//     },
//     {
//       key: "/admin/cmsmenu",
//       icon: <List />,
//       label: <Link to="/admin/cmsmenu">CMS Menu</Link>,
//     },
//   ];

//   const getCurrentPageTitle = () => {
//     const found = menuItems.find((item) => item.key === location.pathname);
//     return found ? found.label?.props?.children || "Dashboard" : "Dashboard";
//   };

//   return (
//     <Layout style={{ minHeight: "100vh", background: "#f3f4f6" }}>
//       <Sider
//         collapsible
//         collapsed={collapsed}
//         onCollapse={setCollapsed}
//         theme="dark"
//         width={256}
//         collapsedWidth={80}
//         style={{
//           position: "fixed",
//           height: "100vh",
//           left: 0,
//           top: 0,
//           zIndex: 1000,
//           background: "#111827",
//         }}
//         className="transition-all duration-300 ease-in-out md:block hidden"
//       >
//         <div className="h-16 flex items-center justify-between px-4 border-b border-gray-800">
//           {collapsed ? (
//             <Link
//               to="/admin"
//               className="flex items-center justify-center w-full"
//             >
//               <Text className="text-xl font-bold text-white">AB</Text>
//             </Link>
//           ) : (
//             <Link to="/admin" className="flex items-center space-x-2">
//               <Text className="text-xl font-bold text-white">AksumBase</Text>
//             </Link>
//           )}
//         </div>
//         <div className="p-4 border-b border-gray-800">
//           {!collapsed && (
//             <div className="flex items-center space-x-3">
//               <Avatar
//                 size={40}
//                 src={avatarUrl}
//                 className="border-2 border-gray-700"
//               >
//                 {!avatarUrl && displayName.charAt(0).toUpperCase()}
//               </Avatar>
//               <div>
//                 <Text className="font-medium text-white block truncate">
//                   {displayName}
//                 </Text>
//                 <Text className="text-xs text-gray-400">Administrator</Text>
//               </div>
//             </div>
//           )}
//         </div>
//         <Menu
//           mode="inline"
//           selectedKeys={[location.pathname]}
//           items={menuItems}
//           className="border-none"
//           style={{
//             background: "#111827",
//             color: "#d1d5db",
//           }}
//           theme="dark"
//         />
//       </Sider>

//       <Layout
//         style={{
//           marginLeft: collapsed ? 80 : 256,
//           transition: "margin-left 0.3s ease-in-out",
//           background: "#f3f4f6",
//         }}
//         className="md:ml-[256px] ml-0"
//       >
//         <Header
//           style={{
//             padding: "0 16px",
//             background: "#ffffff",
//             borderBottom: "1px solid #e5e7eb",
//             display: "flex",
//             justifyContent: "space-between",
//             alignItems: "center",
//             position: "sticky",
//             top: 0,
//             zIndex: 999,
//             boxShadow: "0 1px 2px 0 rgba(0, 0, 0, 0.05)",
//           }}
//         >
//           <Space size="large">
//             <Button
//               icon={collapsed ? <MenuUnfoldOutlined /> : <MenuFoldOutlined />}
//               onClick={() => setCollapsed(!collapsed)}
//               type="text"
//               size="large"
//               className="md:flex hidden hover:bg-gray-100"
//             />
//             <div className="flex justify-center items-center gap-2">
//               <Title level={4} style={{ margin: 0, color: "#1f2937" }}>
//                 {getCurrentPageTitle()}
//               </Title>
//               <Text type="secondary" className="text-sm">
//                 Welcome back, {displayName.split(" ")[0]}
//               </Text>
//             </div>
//           </Space>
//           <Space size="middle">
//             {/* <div className="flex items-center space-x-4">
//               <Avatar src={avatarUrl} size={32} className="border border-gray-200">
//                 {!avatarUrl && displayName.charAt(0).toUpperCase()}
//               </Avatar>
//               <div className="hidden md:block">
//                 <Text className="font-medium text-gray-900">{displayName}</Text>
//                 <Text type="secondary" className="text-xs block">
//                   Administrator
//                 </Text>
//               </div>
//             </div> */}
//             <Button
//               icon={<BackHomeOutlined />}
//               onClick={handleBackToHome}
//               type="default"
//               className="hover:bg-gray-100"
//             >
//               <span className="hidden md:inline">Back to Home</span>
//             </Button>
//             <Button
//               icon={<LogoutOutlined />}
//               onClick={handleLogout}
//               type="default"
//               danger
//               className="hover:bg-red-50"
//             >
//               <span className="hidden md:inline">Logout</span>
//             </Button>
//           </Space>
//         </Header>
//         <Content
//           style={{
//             margin: "24px 16px",
//             padding: "24px",
//             background: colorBgContainer,
//             minHeight: "calc(100vh - 112px)",
//             borderRadius: "8px",
//             boxShadow: "0 1px 3px 0 rgba(0, 0, 0, 0.1)",
//           }}
//         >
//           <Outlet />
//         </Content>
//       </Layout>

//       <div
//         className={`fixed  inset-0 z-50 bg-gray-900/50 transition-opacity duration-300 md:hidden ${
//           collapsed ? "opacity-0 pointer-events-none" : "opacity-100"
//         }`}
//         onClick={() => setCollapsed(true)}
//       >
//         <div
//           className={`fixed inset-y-0 left-0 w-64 bg-gray-900 transform transition-transform duration-300 ease-in-out ${
//             collapsed ? "-translate-x-full" : "translate-x-0"
//           }`}
//           onClick={(e) => e.stopPropagation()}
//         >
//           <div className="h-16 flex items-center justify-between px-4 border-b border-gray-800">
//             <Link to="/admin" className="flex items-center space-x-2">
//               <Text className="text-xl font-bold text-white">AksumBase</Text>
//             </Link>
//             <Button
//               icon={<MenuFoldOutlined />}
//               onClick={() => setCollapsed(true)}
//               type="text"
//               className="text-gray-400 hover:text-white"
//             />
//           </div>
//           <div className="p-4 border-b border-gray-800">
//             <div className="flex items-center space-x-3">
//               <Avatar
//                 size={40}
//                 src={avatarUrl}
//                 className="border-2 border-gray-700"
//               >
//                 {!avatarUrl && displayName.charAt(0).toUpperCase()}
//               </Avatar>
//               <div>
//                 <Text className="font-medium text-white block truncate">
//                   {displayName}
//                 </Text>
//                 <Text className="text-xs text-gray-400">Administrator</Text>
//               </div>
//             </div>
//           </div>
//           <Menu
//             mode="inline "
//             selectedKeys={[location.pathname]}
//             items={menuItems}
//             className="border-none"
//             style={{
//               background: "#111827",
//               color: "#d1d5db",
//             }}
//             theme="dark"
//           />
//         </div>
//       </div>
//     </Layout>
//   );
// };

// export default AdminLayout;

import React, { useEffect } from "react";

import {
  HomeOutlined as BackHomeOutlined,
  BarChartOutlined,
  DollarCircleFilled,
  FlagOutlined,
  HomeOutlined,
  LogoutOutlined,
  MailOutlined,
  MenuFoldOutlined,
  MenuUnfoldOutlined,
  SafetyOutlined,
  SettingOutlined,
  TeamOutlined,
} from "@ant-design/icons";
import {
  Avatar,
  Button,
  Layout,
  Menu,
  Space,
  Typography,
  theme as antdTheme,
} from "antd";
import { Bell, Lamp, List } from "lucide-react";
import { useContext, useState } from "react";
import { GoPackage } from "react-icons/go";
import { HiOutlineUserGroup } from "react-icons/hi";
import { MdOutlineRateReview } from "react-icons/md";
import { RiAdminLine } from "react-icons/ri";
import { Link, Outlet, useLocation, useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";
import useScrollToTop from "../hooks/useScrollToTop";
import apiRequest from "../lib/apiRequest";
import usePropertyNotifications from "../features/admin/notification/usePropertyNotifications";
const { Header, Sider, Content } = Layout;
const { Title, Text } = Typography;

const AdminLayout = () => {
  useScrollToTop();
  const { currentUser, logout } = useContext(AuthContext);
  const { loading, pagination, fetchNotifications } =
    usePropertyNotifications();
  const location = useLocation();
  const navigate = useNavigate();
  const [collapsed, setCollapsed] = useState(false); // Default to collapsed on mobile
  const {
    token: { colorBgContainer },
  } = antdTheme.useToken();

  useEffect(() => {
    fetchNotifications();

    // Optional polling
    const interval = setInterval(() => {
      fetchNotifications();
    }, 30000);

    return () => clearInterval(interval);
  }, [fetchNotifications]);

  const handleLogout = async () => {
    try {
      await apiRequest.post("/auth/logout");
      logout();
      localStorage.removeItem("token");
      localStorage.removeItem("user");
      navigate("/");
    } catch (error) {
      console.error("Logout error:", error);
      logout();
      localStorage.removeItem("token");
      localStorage.removeItem("user");
      localStorage.removeItem("bookmarks");
      navigate("/");
    }
  };

  const handleBackToHome = () => {
    navigate("/");
  };

  const displayName =
    currentUser?.displayName ||
    currentUser?.username ||
    currentUser?.email?.split("@")[0] ||
    "Guest User";

  const avatarUrl = currentUser?.photoURL || currentUser?.avatar;

  const menuItems = [
    {
      key: "/admin",
      icon: <HomeOutlined />,
      label: <Link to="/admin">Dashboard</Link>,
    },
    {
      key: "/admin/country",
      icon: <FlagOutlined />,
      label: <Link to="/admin/country">Country</Link>,
    },
    {
      key: "/admin/moderation",
      icon: <SafetyOutlined />,
      label: <Link to="/admin/moderation">Content Moderation</Link>,
    },
    {
      key: "/admin/users-sessions",
      icon: <Lamp size={15} />,
      label: <Link to="/admin/users-sessions">Users Sessions</Link>,
    },
    {
      key: "/admin/listings",
      icon: <TeamOutlined />,
      label: <Link to="/admin/listings">Profiles</Link>,
    },
    {
      key: "/admin/role-package-transaction",
      icon: <DollarCircleFilled />,
      label: (
        <Link to="/admin/role-package-transaction">Package Transactions</Link>
      ),
    },
    // {
    //   key: "/admin/advertising",
    //   icon: <SoundOutlined />,
    //   label: <Link to="/admin/advertising">Advertising</Link>,
    // },
    {
      key: "/admin/newsletter",
      icon: <MailOutlined />,
      label: <Link to="/admin/newsletter">Newsletter</Link>,
    },
    {
      key: "/admin/users-contact-data",
      icon: <HiOutlineUserGroup />,
      label: <Link to="/admin/users-contact-data">Contacted Users</Link>,
    },
    {
      key: "/admin/estimate-management",
      icon: <HiOutlineUserGroup />,
      label: <Link to="/admin/estimate-management">Estimate Requests</Link>,
    },
    {
      key: "/admin/analytics",
      icon: <BarChartOutlined />,
      label: <Link to="/admin/analytics">Analytics</Link>,
    },
    {
      key: "/admin/admin-management",
      icon: <RiAdminLine />,
      label: <Link to="/admin/admin-management">Admin Management</Link>,
    },
    {
      key: "/admin/user-reviews",
      icon: <MdOutlineRateReview />,
      label: <Link to="/admin/user-reviews">Review Management</Link>,
    },
    // {
    //   key: "/admin/security",
    //   icon: <SafetyOutlined />,
    //   label: <Link to="/admin/security">Security</Link>,
    // },
    // {
    //   key: "/admin/tools",
    //   icon: <ToolOutlined />,
    //   label: <Link to="/admin/tools">Tools</Link>,
    // },
    {
      key: "/admin/settings",
      icon: <SettingOutlined />,
      label: <Link to="/admin/settings">Settings</Link>,
    },
    // {
    //   key: "/admin/users",
    //   icon: <UserOutlined />,
    //   label: <Link to="/admin/users">User Management</Link>,
    // },
    // {
    //   key: "/admin/press",
    //   icon: <PaperClipOutlined />,
    //   label: <Link to="/admin/press">Press Management</Link>,
    // },
    // {
    //   key: "/admin/marketanalysis",
    //   icon: <ShoppingOutlined />,
    //   label: <Link to="/admin/marketanalysis">Market Analysis</Link>,
    // },
    // {
    //   key: "/admin/blogmanagement",
    //   icon: <FileTextOutlined />,
    //   label: <Link to="/admin/blogmanagement">Blog Management</Link>,
    // },
    {
      key: "/admin/subscription_packages",
      icon: <GoPackage />,
      label: <Link to="/admin/subscription_packages">Packages Management</Link>,
    },
    {
      key: "/admin/cmsmenu",
      icon: <List size={15} />,
      label: <Link to="/admin/cmsmenu">CMS Menu</Link>,
    },
  ];

  const getCurrentPageTitle = () => {
    const found = menuItems.find((item) => item.key === location.pathname);
    return found ? found.label?.props?.children || "Dashboard" : "Dashboard";
  };

  return (
    <Layout className="min-h-screen bg-gray-100">
      <Sider
        collapsible
        collapsed={collapsed}
        onCollapse={setCollapsed}
        theme="dark"
        width={256}
        collapsedWidth={80}
        className="hidden md:block fixed inset-y-0 left-0 z-[1000] bg-gray-900 transition-all duration-300 ease-in-out"
      >
        <div className="h-16 flex items-center justify-between px-4 border-b border-gray-800">
          {collapsed ? (
            <Link
              to="/admin"
              className="flex items-center justify-center w-full"
            >
              <Text className="text-xl font-bold text-white">AB</Text>
            </Link>
          ) : (
            <Link to="/admin" className="flex items-center space-x-2">
              <Text className="text-xl font-bold text-white">AksumBase</Text>
            </Link>
          )}
        </div>
        <div className="p-4 border-b border-gray-800">
          {!collapsed && (
            <div className="flex items-center space-x-3">
              <Avatar
                size={40}
                src={avatarUrl}
                className="border-2 border-gray-700"
              >
                {!avatarUrl && displayName.charAt(0).toUpperCase()}
              </Avatar>
              <div>
                <Text className="font-medium text-white block truncate max-w-[180px]">
                  {displayName}
                </Text>
                <Text className="text-xs text-gray-400">Administrator</Text>
              </div>
            </div>
          )}
        </div>
        <div className="h-[calc(100vh-8rem)] overflow-y-auto scrollbar-thin scrollbar-thumb-gray-700 scrollbar-track-gray-900  pb-28">
          <Menu
            mode="inline"
            selectedKeys={[location.pathname]}
            items={menuItems}
            className="border-none"
            style={{
              background: "#111827",
              color: "#d1d5db",
            }}
            theme="dark"
          />
        </div>
      </Sider>

      <Layout
        className={`transition-all duration-300 ease-in-out ${
          collapsed ? "md:ml-20 ml-0" : "md:ml-64 ml-0"
        }`}
      >
        <Header className="bg-white border-b border-gray-200 flex justify-between items-center px-4 sticky top-0 z-[999] shadow-sm">
          <Space size="large">
            <Button
              icon={collapsed ? <MenuUnfoldOutlined /> : <MenuFoldOutlined />}
              onClick={() => setCollapsed(!collapsed)}
              type="text"
              size="large"
              className="flex hover:bg-gray-100"
            />
            <div className="flex items-center gap-2">
              <Title level={4} className="m-0 mt-2 text-gray-800">
                {getCurrentPageTitle()}
              </Title>
              <Text type="secondary" className="text-sm hidden sm:block">
                Welcome back, {displayName.split(" ")[0]}
              </Text>
            </div>
          </Space>
          <Space size="middle">
            {/* <div className="flex items-center space-x-4">
              <Avatar src={avatarUrl} size={32} className="border border-gray-200">
                {!avatarUrl && displayName.charAt(0).toUpperCase()}
              </Avatar>
              <div className="hidden md:block">
                <Text className="font-medium text-gray-900">{displayName}</Text>
                <Text type="secondary" className="text-xs block">
                  Administrator
                </Text>
              </div>
            </div> */}
            <Link to="/admin/notifications-property">
              <Button
                icon={<Bell size={18} />}
                loading={loading}
                type="text"
                className="hover:bg-gray-100 relative mt-2"
              >
                <span className="absolute top-0 right-0 bg-red-500 text-white rounded-full w-4 h-4 flex items-center justify-center text-xs">
                  {pagination.total}
                </span>
              </Button>
            </Link>

            <Button
              icon={<BackHomeOutlined />}
              onClick={handleBackToHome}
              type="default"
              className="hover:bg-gray-100"
            >
              <span className="hidden md:inline">Back to Home</span>
            </Button>
            <Button
              icon={<LogoutOutlined />}
              onClick={handleLogout}
              type="default"
              danger
              className="hover:bg-red-50"
            >
              <span className="hidden md:inline">Logout</span>
            </Button>
          </Space>
        </Header>
        <Content className="m-1 md:m-4 p-1 md:p-6 bg-white min-h-[calc(100vh-4rem)] rounded-lg shadow-sm">
          <Outlet />
        </Content>
      </Layout>

      <div
        className={`fixed inset-0 z-50 bg-gray-900/50 transition-opacity duration-300 md:hidden ${
          collapsed ? "opacity-0 pointer-events-none" : "opacity-100"
        }`}
        onClick={() => setCollapsed(true)}
      >
        <div
          className={`fixed inset-y-0 left-0 w-64 bg-gray-900 transform transition-transform duration-300 ease-in-out ${
            collapsed ? "-translate-x-full" : "translate-x-0"
          }`}
          onClick={(e) => e.stopPropagation()}
        >
          <div className="h-16 flex items-center justify-between px-4 border-b border-gray-800">
            <Link to="/admin" className="flex items-center space-x-2">
              <Text className="text-xl font-bold text-white">AksumBase</Text>
            </Link>
            <Button
              icon={<MenuFoldOutlined />}
              onClick={() => setCollapsed(true)}
              type="text"
              className="text-gray-400 hover:text-white"
            />
          </div>
          <div className="p-4 border-b border-gray-800">
            <div className="flex items-center space-x-3">
              <Avatar
                size={40}
                src={avatarUrl}
                className="border-2 border-gray-700"
              >
                {!avatarUrl && displayName.charAt(0).toUpperCase()}
              </Avatar>
              <div>
                <Text className="font-medium text-white block truncate max-w-[180px]">
                  {displayName}
                </Text>
                <Text className="text-xs text-gray-400">Administrator</Text>
              </div>
            </div>
          </div>
          <div className="h-[calc(100vh-8rem)] overflow-y-auto scrollbar-thin scrollbar-thumb-gray-700 scrollbar-track-gray-900 pb-28">
            <Menu
              mode="inline"
              selectedKeys={[location.pathname]}
              items={menuItems}
              className="border-none"
              style={{
                background: "#111827",
                color: "#d1d5db",
              }}
              theme="dark"
            />
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default AdminLayout;
