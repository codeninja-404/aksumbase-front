import React from "react";
import {
  ArrowRightStartOnRectangleIcon,
  ChartBarIcon,
  ChevronDownIcon,
  Cog6ToothIcon,
  UserCircleIcon,
} from "@heroicons/react/24/outline";
import { useContext, useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import Logo from "../../assets/images/AksumBase_logo.png";
import { AuthContext } from "../../context/AuthContext";
import { apiRequest } from "../../lib/apiRequest";
import { Button, Dropdown, Menu } from "antd";
import { MenuOutlined, CloseOutlined } from "@ant-design/icons";
import useSiteConfiguration from "../hooks/useSiteConfiguration";

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const { logout, currentUser, isAdmin } = useContext(AuthContext);
  const navigate = useNavigate();
  const location = useLocation();
  const { config } = useSiteConfiguration();
  console.log(config);

  const handleLogout = async () => {
    try {
      const email = currentUser.email;
      const res = await apiRequest.post("authentication/logout", { email });
      if (res.data.success) {
        localStorage.removeItem("token");
        localStorage.removeItem("user");
        navigate("/login");
        window.location.reload();
      }
    } catch (error) {
      console.error("Logout error:", error);
      logout();
      localStorage.removeItem("token");
      localStorage.removeItem("user");
      localStorage.removeItem("bookmarks");
      navigate("/");
    }
  };

  const displayName =
    currentUser?.displayName ||
    currentUser?.username ||
    currentUser?.email?.split("@")[0] ||
    "Guest User";

  const avatarUrl = currentUser?.avatar || currentUser?.photoURL;

  // Profile Dropdown Menu
  const profileMenu = (
    <Menu
      className="w-48 bg-white rounded-md shadow-lg border border-[#8cb4d4]/20 mt-2"
      style={{ padding: 0 }}
    >
      <Menu.ItemGroup>
        <div className="px-4 py-2 border-b border-[#8cb4d4]/10">
          <p className="text-sm font-medium text-[#2e261d]">{displayName}</p>
          <p className="text-xs text-[#2e261d]/60 break-words">
            {currentUser?.email}
          </p>
        </div>
      </Menu.ItemGroup>
      {isAdmin && (
        <Menu.Item
          key="admin"
          className={`flex items-center px-4 py-2 text-sm text-[#2e261d] hover:bg-[#8cb4d4]/10 transition-colors duration-150 w-full ${
            location.pathname === "/admin"
              ? "!text-blue-600 font-semibold  !bg-[#8cb4d4]/10"
              : ""
          }`}
        >
          <Link
            to="/admin"
            className={`flex items-center w-full `}
            onClick={() => setIsProfileOpen(false)}
          >
            <ChartBarIcon className="h-5 w-5 mr-2 text-[#1e498c]" />
            Dashboard
          </Link>
        </Menu.Item>
      )}
      {!isAdmin && (
        <Menu.Item
          key="settings"
          className={`flex items-center px-4 py-2 text-sm text-[#2e261d] hover:bg-[#8cb4d4]/10 transition-colors duration-150 w-full ${
            location.pathname === "/settings"
              ? "!text-blue-600 font-semibold  !bg-[#8cb4d4]/10"
              : ""
          }`}
        >
          <Link
            to="/settings"
            className={`flex items-center w-full `}
            onClick={() => setIsProfileOpen(false)}
          >
            <Cog6ToothIcon className="h-5 w-5 mr-2 text-[#1e498c]" />
            Settings
          </Link>
        </Menu.Item>
      )}
      <Menu.Item
        key="logout"
        className="flex items-center px-4 py-2 text-sm text-[#2e261d] hover:bg-[#8cb4d4]/10 transition-colors duration-150"
      >
        <button
          onClick={handleLogout}
          className="flex items-center w-full text-left"
        >
          <ArrowRightStartOnRectangleIcon className="h-5 w-5 mr-2 text-[#1e498c]" />
          Sign Out
        </button>
      </Menu.Item>
    </Menu>
  );

  // Mobile Menu Items
  const mobileMenuItems = [
    {
      key: "buy",
      label: (
        <Link
          to="/buy"
          className={`block w-full ${
            location.pathname === "/buy"
              ? "text-blue-600 font-semibold border-b-2 border-blue-600"
              : ""
          }`}
        >
          Buy
        </Link>
      ),
    },
    {
      key: "rent",
      label: (
        <Link
          to="/rent"
          className={`block w-full ${
            location.pathname === "/rent"
              ? "text-blue-600 font-semibold border-b-2 border-blue-600"
              : ""
          }`}
        >
          Rent
        </Link>
      ),
    },
    {
      key: "sell",
      label: (
        <Link
          to="/sell"
          className={`block w-full ${
            location.pathname === "/sell"
              ? "text-blue-600 font-semibold border-b-2 border-blue-600"
              : ""
          }`}
        >
          Sell
        </Link>
      ),
    },
    {
      key: "home-loans",
      label: (
        <Link
          to="/home-loans"
          className={`block w-full ${
            location.pathname === "/home-loans"
              ? "text-blue-600 font-semibold border-b-2 border-blue-600"
              : ""
          }`}
        >
          Home Loans
        </Link>
      ),
    },
    {
      key: "find-agent",
      label: (
        <Link
          to="/find-agent"
          className={`block w-full ${
            location.pathname === "/find-agent"
              ? "text-blue-600 font-semibold border-b-2 border-blue-600"
              : ""
          }`}
        >
          Find an Agent
        </Link>
      ),
    },
    {
      key: "advertise",
      label: (
        <Link
          to="/advertise"
          className={`block w-full ${
            location.pathname === "/advertise"
              ? "text-blue-600 font-semibold border-b-2 border-blue-600"
              : ""
          }`}
        >
          Advertise
        </Link>
      ),
    },
    {
      key: "bookmarks",
      label: (
        <Link
          to="/bookmarks"
          className={`block w-full ${
            location.pathname === "/bookmarks"
              ? "text-blue-600 font-semibold border-b-2 border-blue-600"
              : ""
          }`}
        >
          Bookmarks
        </Link>
      ),
    },
  ];

  return (
    <header className="bg-white border-b border-[#8cb4d4]/20 sticky top-0 z-50 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <nav>
          <div className="flex justify-between items-center py-3">
            {/* Logo */}
            <div className="flex-shrink-0 flex items-center">
              <Link to="/" className="text-2xl font-bold text-[#1e498c]">
                <img
                  src={config?.logo || Logo}
                  alt="AKSUMBASE"
                  className="w-36 sm:w-44 lg:w-52 h-auto"
                />
              </Link>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex lg:items-center lg:space-x-6">
              <div className="flex items-center space-x-6">
                <Link
                  to="/buy"
                  className={`text-[#2e261d] hover:text-[#1e498c] transition-colors duration-150 ${
                    location.pathname === "/buy"
                      ? "text-blue-600 font-semibold border-b-2 border-blue-600"
                      : ""
                  }`}
                >
                  Buy
                </Link>
                <Link
                  to="/rent"
                  className={`text-[#2e261d] hover:text-[#1e498c] transition-colors duration-150 ${
                    location.pathname === "/rent"
                      ? "text-blue-600 font-semibold border-b-2 border-blue-600"
                      : ""
                  }`}
                >
                  Rent
                </Link>
                <Link
                  to="/sell"
                  className={`text-[#2e261d] hover:text-[#1e498c] transition-colors duration-150 ${
                    location.pathname === "/sell"
                      ? "text-blue-600 font-semibold border-b-2 border-blue-600"
                      : ""
                  }`}
                >
                  Sell
                </Link>
                <Link
                  to="/home-loans"
                  className={`text-[#2e261d] hover:text-[#1e498c] transition-colors duration-150 ${
                    location.pathname === "/home-loans"
                      ? "text-blue-600 font-semibold border-b-2 border-blue-600"
                      : ""
                  }`}
                >
                  Home Loans
                </Link>
                <Link
                  to="/find-agent"
                  className={`text-[#2e261d] hover:text-[#1e498c] transition-colors duration-150 ${
                    location.pathname === "/find-agent"
                      ? "text-blue-600 font-semibold border-b-2 border-blue-600"
                      : ""
                  }`}
                >
                  Find an Agent
                </Link>
                <Link
                  to="/advertise"
                  className={`text-[#2e261d] hover:text-[#1e498c] transition-colors duration-150 ${
                    location.pathname === "/advertise"
                      ? "text-blue-600 font-semibold border-b-2 border-blue-600"
                      : ""
                  }`}
                >
                  Advertise
                </Link>
                <Link
                  to="/bookmarks"
                  className={`text-[#2e261d] hover:text-[#1e498c] transition-colors duration-150 ${
                    location.pathname === "/bookmarks"
                      ? "text-blue-600 font-semibold border-b-2 border-blue-600"
                      : ""
                  }`}
                >
                  Bookmarks
                </Link>
              </div>
            </div>

            {/* Right Navigation */}
            <div className="flex items-center space-x-4">
              {currentUser ? (
                <Dropdown
                  overlay={profileMenu}
                  trigger={["click"]}
                  onOpenChange={(visible) => setIsProfileOpen(visible)}
                >
                  <div className="flex items-center space-x-2 text-[#2e261d] hover:text-[#1e498c] focus:outline-none cursor-pointer transition-colors duration-150">
                    {avatarUrl ? (
                      <div className="flex items-center space-x-2">
                        <span className="text-sm font-medium text-[#2e261d] hidden sm:inline">
                          {displayName}
                        </span>
                        <ChevronDownIcon
                          className={`h-5 w-5 text-[#1e498c] transition-transform duration-200 ease-in-out ${
                            isProfileOpen ? "rotate-180" : "rotate-0"
                          }`}
                        />
                        <img
                          src={avatarUrl}
                          alt="Profile"
                          className="h-8 w-8 rounded-full object-cover"
                        />
                      </div>
                    ) : (
                      <div className="flex items-center space-x-1">
                        <span className="text-sm font-medium text-[#2e261d] hidden sm:inline">
                          {displayName}
                        </span>
                        <ChevronDownIcon
                          className={`h-5 w-5 text-[#1e498c] transition-transform duration-200 ease-in-out ${
                            isProfileOpen ? "rotate-180" : "rotate-0"
                          }`}
                        />
                        <UserCircleIcon className="h-8 w-8 text-[#1e498c]" />
                      </div>
                    )}
                  </div>
                </Dropdown>
              ) : (
                <Link to="/login">
                  <Button
                    type="primary"
                    className="px-3 sm:px-4 lg:px-6 py-1.5 text-sm font-semibold text-white bg-[#1e498c] hover:bg-[#1e498c]/90 rounded-md transition duration-150 ease-in-out h-auto"
                  >
                    Sign in
                  </Button>
                </Link>
              )}

              {/* Mobile menu button */}
              <div className="block lg:hidden">
                <Button
                  type="text"
                  className="rounded-md hover:bg-[#8cb4d4]/10 transition-colors duration-150 flex items-center justify-center "
                  onClick={() => setIsMenuOpen(!isMenuOpen)}
                  icon={
                    isMenuOpen ? (
                      <CloseOutlined className="text-[#1e498c] text-xl" />
                    ) : (
                      <MenuOutlined className="text-[#1e498c] text-xl" />
                    )
                  }
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                />
              </div>
            </div>
          </div>

          {/* Mobile menu */}
          <div
            className={`!lg:hidden transition-all duration-300 ease-in-out transform ${
              isMenuOpen
                ? "max-h-screen opacity-100 translate-y-0"
                : "max-h-0 opacity-0 -translate-y-4 overflow-hidden"
            }`}
          >
            <Menu
              mode="vertical"
              items={mobileMenuItems}
              className="px-2 pt-2 pb-3 space-y-1 bg-white"
              style={{ border: "none" }}
            >
              {mobileMenuItems.map((item, index) => (
                <Menu.Item
                  key={item.key}
                  className="block px-3 py-2 text-base font-medium text-[#2e261d] hover:text-[#1e498c] hover:bg-[#8cb4d4]/10 rounded-md transition-all duration-200 ease-in-out"
                  style={{
                    transform: isMenuOpen
                      ? "translateX(0)"
                      : "translateX(-10px)",
                    transitionDelay: `${index * 50}ms`,
                  }}
                >
                  {item.label}
                </Menu.Item>
              ))}
            </Menu>
          </div>
        </nav>
      </div>
    </header>
  );
};

export default Navbar;
