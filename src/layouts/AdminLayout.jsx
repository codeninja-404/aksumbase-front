// import React, { useState, useContext } from "react";
// import { Link, Outlet, useLocation } from "react-router-dom";
// import {
//   HomeIcon,
//   ShieldCheckIcon,
//   UserGroupIcon,
//   MegaphoneIcon,
//   EnvelopeIcon,
//   ChartBarIcon,
//   WrenchScrewdriverIcon,
//   Cog6ToothIcon,
// } from "@heroicons/react/24/outline";
// import { AuthContext } from "../context/AuthContext";
// import { PaperClipIcon } from "@heroicons/react/24/solid";
// import { List, ShoppingBasket } from "lucide-react";

// const AdminLayout = () => {
//   const { currentUser } = useContext(AuthContext);
//   const location = useLocation();
//   const [isSidebarOpen, setIsSidebarOpen] = useState(true);

//   const navigation = [
//     { name: "Dashboard", href: "/admin", icon: HomeIcon },
//     {
//       name: "Content Moderation",
//       href: "/admin/moderation",
//       icon: ShieldCheckIcon,
//     },
//     {
//       name: "Listings & Profiles",
//       href: "/admin/listings",
//       icon: UserGroupIcon,
//     },
//     { name: "Advertising", href: "/admin/advertising", icon: MegaphoneIcon },
//     { name: "Newsletter", href: "/admin/newsletter", icon: EnvelopeIcon },
//     { name: "Analytics", href: "/admin/analytics", icon: ChartBarIcon },
//     { name: "Security", href: "/admin/security", icon: ShieldCheckIcon },
//     { name: "Tools", href: "/admin/tools", icon: WrenchScrewdriverIcon },
//     { name: "Settings", href: "/admin/settings", icon: Cog6ToothIcon },
//     { name: "User Management", href: "/admin/users", icon: UserGroupIcon },
//     { name: "Press Management", href: "/admin/press", icon: PaperClipIcon },
//     {
//       name: "Market Analysis",
//       href: "/admin/marketanalysis",
//       icon: ShoppingBasket,
//     },
//     {
//       name: "Blog Management",
//       href: "/admin/blogmanagement",
//       icon: List,
//     },
//   ];

//   const displayName =
//     currentUser?.displayName ||
//     currentUser?.username ||
//     currentUser?.email?.split("@")[0] ||
//     "Guest User";

//   const avatarUrl = currentUser?.photoURL || currentUser?.avatar;

//   return (
//     <div className="flex min-h-screen bg-gray-100">
//       {/* Sidebar */}
//       <div
//         className={`${
//           isSidebarOpen ? "w-64" : "w-20"
//         } fixed inset-y-0 left-0 z-50 bg-gray-900 transition-all duration-300 ease-in-out`}
//       >
//         <div className="flex h-16 items-center justify-between px-4">
//           {isSidebarOpen ? (
//             <Link to="/admin" className="flex items-center space-x-2">
//               <span className="text-xl font-bold text-white">AksumBase</span>
//             </Link>
//           ) : (
//             <Link
//               to="/admin"
//               className="flex items-center justify-center w-full"
//             >
//               <span className="text-xl font-bold text-white">AB</span>
//             </Link>
//           )}
//           <button
//             onClick={() => setIsSidebarOpen(!isSidebarOpen)}
//             className="text-gray-400 hover:text-white focus:outline-none"
//           >
//             <svg
//               className="h-6 w-6"
//               fill="none"
//               viewBox="0 0 24 24"
//               stroke="currentColor"
//             >
//               {isSidebarOpen ? (
//                 <path
//                   strokeLinecap="round"
//                   strokeLinejoin="round"
//                   strokeWidth={2}
//                   d="M11 19l-7-7 7-7m8 14l-7-7 7-7"
//                 />
//               ) : (
//                 <path
//                   strokeLinecap="round"
//                   strokeLinejoin="round"
//                   strokeWidth={2}
//                   d="M13 5l7 7-7 7M5 5l7 7-7 7"
//                 />
//               )}
//             </svg>
//           </button>
//         </div>
//         <nav className="flex-1 px-2 py-4 space-y-1">
//           {navigation.map((item) => {
//             const isActive = location.pathname === item.href;
//             return (
//               <Link
//                 key={item.name}
//                 to={item.href}
//                 className={`flex items-center px-4 py-2 text-sm font-medium rounded-md ${
//                   isActive
//                     ? "bg-gray-800 text-white"
//                     : "text-gray-300 hover:bg-gray-700 hover:text-white"
//                 }`}
//               >
//                 <item.icon className="h-5 w-5 mr-3" />
//                 {isSidebarOpen && <span>{item.name}</span>}
//               </Link>
//             );
//           })}
//         </nav>
//       </div>

//       {/* Main Content */}
//       <div
//         className={`flex-1 ${
//           isSidebarOpen ? "ml-64" : "ml-20"
//         } transition-all duration-300 ease-in-out`}
//       >
//         <div className="sticky top-0 z-40 flex h-16 shrink-0 items-center gap-x-4 border-b border-gray-200 bg-white px-4 shadow-sm">
//           <div className="flex flex-1 gap-x-4 self-stretch">
//             <div className="flex flex-1">
//               <h1 className="text-xl font-semibold text-gray-900">
//                 {navigation.find((item) => item.href === location.pathname)
//                   ?.name || "Dashboard"}
//               </h1>
//             </div>
//             <div className="flex items-center gap-x-4">
//               <div className="flex items-center gap-x-4">
//                 <img
//                   className="h-8 w-8 rounded-full bg-gray-50"
//                   src={avatarUrl}
//                   alt=""
//                 />
//                 <span className="text-sm font-semibold leading-6 text-gray-900">
//                   {displayName}
//                 </span>
//               </div>
//             </div>
//           </div>
//         </div>
//         <main className="py-6">
//           <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
//             <Outlet />
//           </div>
//         </main>
//       </div>
//     </div>
//   );
// };

// export default AdminLayout;

import React, { useState, useContext } from "react";
import { Link, Outlet, useLocation } from "react-router-dom";
import {
  HomeIcon,
  ShieldCheckIcon,
  UserGroupIcon,
  MegaphoneIcon,
  EnvelopeIcon,
  ChartBarIcon,
  WrenchScrewdriverIcon,
  Cog6ToothIcon,
} from "@heroicons/react/24/outline";
import { AuthContext } from "../context/AuthContext";
import { PaperClipIcon } from "@heroicons/react/24/solid";
import { List, LucideHammer, ShoppingBasket } from "lucide-react";

const AdminLayout = () => {
  const { currentUser } = useContext(AuthContext);
  const location = useLocation();
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  const navigation = [
    { name: "Dashboard", href: "/admin", icon: HomeIcon },
    {
      name: "Content Moderation",
      href: "/admin/moderation",
      icon: ShieldCheckIcon,
    },
    {
      name: "Listings & Profiles",
      href: "/admin/listings",
      icon: UserGroupIcon,
    },
    { name: "Advertising", href: "/admin/advertising", icon: MegaphoneIcon },
    { name: "Newsletter", href: "/admin/newsletter", icon: EnvelopeIcon },
    { name: "Analytics", href: "/admin/analytics", icon: ChartBarIcon },
    { name: "Security", href: "/admin/security", icon: ShieldCheckIcon },
    { name: "Tools", href: "/admin/tools", icon: WrenchScrewdriverIcon },
    { name: "Settings", href: "/admin/settings", icon: Cog6ToothIcon },
    { name: "User Management", href: "/admin/users", icon: UserGroupIcon },
    { name: "Press Management", href: "/admin/press", icon: PaperClipIcon },
    {
      name: "Market Analysis",
      href: "/admin/marketanalysis",
      icon: ShoppingBasket,
    },
    {
      name: "Sell Tips",
      href: "/admin/selltipsmanagement",
      icon: ShoppingBasket,
    },
    {
      name: "Byuing Guide",
      href: "/admin/buyingguidemanagement",
      icon: ShoppingBasket,
    },
    {
      name: "Market Insights",
      href: "/admin/marketinsightsmanagement",
      icon: ShoppingBasket,
    },
    {
      name: "Blog Management",
      href: "/admin/blogmanagement",
      icon: List,
    },
     {
      name: "CMS Menu",
      href: "/admin/cmsmenu",
      icon: List,
    },
    // {
    //   name: "Node Configuration",
    //   href: "/admin/configuration",
    //   icon: LucideHammer,
    // },
  ];

  const displayName =
    currentUser?.displayName ||
    currentUser?.username ||
    currentUser?.email?.split("@")[0] ||
    "Guest User";

  const avatarUrl = currentUser?.photoURL || currentUser?.avatar;

  return (
    <div className="flex min-h-screen bg-gray-100">
      {/* Sidebar */}
      <div
        className={`${
          isSidebarOpen ? "w-64" : "w-20"
        } fixed inset-y-0 left-0 z-50 bg-gray-900 transition-all duration-300 ease-in-out`}
      >
        <div className="flex h-16 items-center justify-between px-4">
          {isSidebarOpen ? (
            <Link to="/admin" className="flex items-center space-x-2">
              <span className="text-xl font-bold text-white">AksumBase</span>
            </Link>
          ) : (
            <Link
              to="/admin"
              className="flex items-center justify-center w-full"
            >
              <span className="text-xl font-bold text-white">AB</span>
            </Link>
          )}
          <button
            onClick={() => setIsSidebarOpen(!isSidebarOpen)}
            className="text-gray-400 hover:text-white focus:outline-none"
          >
            <svg
              className="h-6 w-6"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              {isSidebarOpen ? (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M11 19l-7-7 7-7m8 14l-7-7 7-7"
                />
              ) : (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M13 5l7 7-7 7M5 5l7 7-7 7"
                />
              )}
            </svg>
          </button>
        </div>
        <nav className="flex-1 px-2 py-4 space-y-1">
          {navigation.map((item) => {
            const isActive = location.pathname === item.href;
            return (
              <Link
                key={item.name}
                to={item.href}
                className={`flex items-center px-4 py-2 text-sm font-medium rounded-md ${
                  isActive
                    ? "bg-gray-800 text-white"
                    : "text-gray-300 hover:bg-gray-700 hover:text-white"
                }`}
              >
                <item.icon className="h-5 w-5 mr-3" />
                {isSidebarOpen && <span>{item.name}</span>}
              </Link>
            );
          })}
        </nav>
      </div>

      {/* Main Content */}
      <div
        className={`flex-1 ${
          isSidebarOpen ? "ml-64" : "ml-20"
        } transition-all duration-300 ease-in-out`}
      >
        <div className="sticky top-0 z-40 flex h-16 shrink-0 items-center gap-x-4 border-b border-gray-200 bg-white px-4 shadow-sm">
          <div className="flex flex-1 gap-x-4 self-stretch">
            <div className="flex flex-1">
              <h1 className="text-xl font-semibold text-gray-900">
                {navigation.find((item) => item.href === location.pathname)
                  ?.name || "Dashboard"}
              </h1>
            </div>
            <div className="flex items-center gap-x-4">
              <div className="flex items-center gap-x-4">
                <img
                  className="h-8 w-8 rounded-full bg-gray-50"
                  src={avatarUrl}
                  alt=""
                />
                <span className="text-sm font-semibold leading-6 text-gray-900">
                  {displayName}
                </span>
              </div>
            </div>
          </div>
        </div>
        <main className="py-6">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
};

export default AdminLayout;
