import { Link } from "react-router-dom";
import { useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import {
  UserCircleIcon,
  Cog6ToothIcon,
  ArrowRightStartOnRectangleIcon,
  ChartBarIcon,
  ChevronDownIcon,
} from "@heroicons/react/24/outline";
import { AuthContext } from "../../context/AuthContext";
import { apiRequest } from "../../lib/apiRequest";
import Logo from "../../assets/images/AksumBase_logo.png";
// import { useCurrentUser } from "../hooks/useCurrentUser";
// import { logoutFunc } from "../../lib/auth";

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const { logout, currentUser, isAdmin } = useContext(AuthContext);
  const navigate = useNavigate();

  // const { user: currentUser } = useCurrentUser();

  console.log(currentUser);

  // Debug log to check currentUser

  console.log(currentUser);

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

  // Get user display name and avatar
  const displayName =
    currentUser?.displayName ||
    currentUser?.username ||
    currentUser?.email?.split("@")[0] ||
    "Guest User";

  const avatarUrl = currentUser?.avatar || currentUser?.photoURL;

  return (
    <header className="bg-white border-b border-[#8cb4d4]/20 sticky top-0 z-50 shadow-sm">
      <div className="max-w-8xl mx-auto">
        <nav className="px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-3">
            {/* Logo */}
            <div className="flex-shrink-0 flex items-center">
              <Link to="/" className="text-2xl font-bold text-[#1e498c]">
                <img src={Logo} alt="AKSUMBASE" className="lg:w-52 w-36" />
              </Link>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex lg:items-center lg:space-x-6">
              <div className="flex items-center space-x-6">
                <Link
                  to="/buy"
                  className="text-[#2e261d]  hover:text-[#1e498c] transition-colors"
                >
                  Buy
                </Link>
                <Link
                  to="/rent"
                  className="text-[#2e261d] hover:text-[#1e498c] transition-colors"
                >
                  Rent
                </Link>
                <Link
                  to="/sell"
                  className="text-[#2e261d] hover:text-[#1e498c] transition-colors"
                >
                  Sell
                </Link>
                <Link
                  to="/home-loans"
                  className="text-[#2e261d] hover:text-[#1e498c] transition-colors"
                >
                  Home Loans
                </Link>
                <Link
                  to="/find-agent"
                  className="text-[#2e261d] hover:text-[#1e498c] transition-colors"
                >
                  Find an Agent
                </Link>
                <Link
                  to="/advertise"
                  className="text-[#2e261d] hover:text-[#1e498c] transition-colors"
                >
                  Advertise
                </Link>
                 <Link
                  to="/bookmarks"
                  className="text-[#2e261d] hover:text-[#1e498c] transition-colors"
                >
                 BookMarks
                </Link>
              </div>
            </div>

            {/* Right Navigation */}
            <div className="flex items-center space-x-4">
              {currentUser ? (
                <div className="relative">
                  <button
                    onClick={() => setIsProfileOpen(!isProfileOpen)}
                    className="flex items-center space-x-2 text-[#2e261d] hover:text-[#1e498c] focus:outline-none"
                  >
                    {avatarUrl ? (
                      <div className="flex items-center space-x-2">
                        <span className="text-sm font-medium text-[#2e261d]">
                          {displayName}
                        </span>
                        <ChevronDownIcon className="h-5 w-5 text-[#1e498c]" />
                        <img
                          src={avatarUrl}
                          alt="Profile"
                          className="h-8 w-8 rounded-full object-cover"
                        />
                      </div>
                    ) : (
                      <div className="flex items-center space-x-1">
                        <UserCircleIcon className="h-8 w-8 text-[#1e498c]" />
                        <span className="text-sm font-medium text-[#2e261d]">
                          {displayName}
                        </span>
                        <ChevronDownIcon className="h-5 w-5 text-[#1e498c]" />
                      </div>
                    )}
                  </button>

                  {/* Profile Dropdown */}
                  {isProfileOpen && (
                    <div className="absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg py-1 z-50 border border-[#8cb4d4]/20">
                      <div className="px-4 py-2 border-b border-[#8cb4d4]/10">
                        <p className="text-sm font-medium text-[#2e261d]">
                          {displayName}
                        </p>
                        <p className="text-xs text-[#2e261d]/60">
                          {currentUser.email}
                        </p>
                      </div>
                      {/* <Link
                        to="/profile"
                        className="flex items-center px-4 py-2 text-sm text-[#2e261d] hover:bg-[#8cb4d4]/10"
                        onClick={() => setIsProfileOpen(false)}
                      >
                        <UserCircleIcon className="h-5 w-5 mr-2 text-[#1e498c]" />
                        Profile
                      </Link> */}
                      {isAdmin && (
                        <Link
                          to="/admin"
                          className="flex items-center px-4 py-2 text-sm text-[#2e261d] hover:bg-[#8cb4d4]/10"
                          onClick={() => setIsProfileOpen(false)}
                        >
                          <ChartBarIcon className="h-5 w-5 mr-2 text-[#1e498c]" />
                          Dashboard
                        </Link>
                      )}
                      <Link
                        to="/settings"
                        className="flex items-center px-4 py-2 text-sm text-[#2e261d] hover:bg-[#8cb4d4]/10"
                        onClick={() => setIsProfileOpen(false)}
                      >
                        <Cog6ToothIcon className="h-5 w-5 mr-2 text-[#1e498c]" />
                        Settings
                      </Link>
                      <button
                        onClick={handleLogout}
                        className="flex items-center w-full text-left px-4 py-2 text-sm text-[#2e261d] hover:bg-[#8cb4d4]/10"
                      >
                        <ArrowRightStartOnRectangleIcon className="h-5 w-5 mr-2 text-[#1e498c]" />
                        Sign Out
                      </button>
                    </div>
                  )}
                </div>
              ) : (
                <div className="flex items-center space-x-4">
                  <Link
                    to="/login"
                    className="px-3 lg:px-6 py-2 text-sm font-semibold text-white bg-[#1e498c] hover:bg-[#1e498c]/90 rounded-md transition duration-150 ease-in-out"
                  >
                    Sign in
                  </Link>
                </div>
              )}

              {/* Mobile menu button */}
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="lg:hidden p-2 rounded-md hover:bg-[#8cb4d4]/10"
              >
                <svg
                  className="h-6 w-6 text-[#1e498c]"
                  fill="none"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  {isMenuOpen ? (
                    <path d="M6 18L18 6M6 6l12 12" />
                  ) : (
                    <path d="M4 6h16M4 12h16M4 18h16" />
                  )}
                </svg>
              </button>
            </div>
          </div>

          {/* Mobile menu */}
          <div className={`lg:hidden ${isMenuOpen ? "block" : "hidden"}`}>
            <div className="px-2 pt-2 pb-3 space-y-1">
              <Link
                to="/buy"
                className="block px-3 py-2 text-base font-medium text-[#2e261d] hover:text-[#1e498c] hover:bg-[#8cb4d4]/10 rounded-md"
              >
                Buy
              </Link>
              <Link
                to="/rent"
                className="block px-3 py-2 text-base font-medium text-[#2e261d] hover:text-[#1e498c] hover:bg-[#8cb4d4]/10 rounded-md"
              >
                Rent
              </Link>
              <Link
                to="/sell"
                className="block px-3 py-2 text-base font-medium text-[#2e261d] hover:text-[#1e498c] hover:bg-[#8cb4d4]/10 rounded-md"
              >
                Sell
              </Link>
              <Link
                to="/home-loans"
                className="block px-3 py-2 text-base font-medium text-[#2e261d] hover:text-[#1e498c] hover:bg-[#8cb4d4]/10 rounded-md"
              >
                Home Loans
              </Link>
              <Link
                to="/find-agent"
                className="block px-3 py-2 text-base font-medium text-[#2e261d] hover:text-[#1e498c] hover:bg-[#8cb4d4]/10 rounded-md"
              >
                Find an Agent
              </Link>
              <Link
                to="/advertise"
                className="block px-3 py-2 text-base font-medium text-[#2e261d] hover:text-[#1e498c] hover:bg-[#8cb4d4]/10 rounded-md"
              >
                Advertise
              </Link>
            </div>
          </div>
        </nav>
      </div>
    </header>
  );
};

export default Navbar;
