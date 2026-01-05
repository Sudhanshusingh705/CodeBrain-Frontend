import React from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useProfile } from "../context/ProfileContext";
import { useDarkMode } from "../context/DarkModeContext";

// Import icons from react-icons (Io5 is a modern set)
import {
  IoGridOutline, // Dashboard
  IoBookOutline, // Study Materials
  IoSchoolOutline, // Courses
  IoCodeSlashOutline, // Code Challenges
  IoWalletOutline, // Payment History
  IoHelpCircleOutline, // Support
  IoLogOutOutline, // Sign Out
  IoClose, // Close button
  IoChevronDown, // Dropdown arrow
} from "react-icons/io5";

// Define menu items using the new icons and paths from your original code
const mainNavItems = [
  { name: "Dashboard", icon: <IoGridOutline size={20} />, path: "/dashboard" },
  {
    name: "Study Materials",
    icon: <IoBookOutline size={20} />,
    path: "/dashboard/study-materials",
  },
  {
    name: "Courses",
    icon: <IoSchoolOutline size={20} />,
    path: "/dashboard/courses",
  },
  {
    name: "Code Challenges",
    icon: <IoCodeSlashOutline size={20} />,
    path: "/dashboard/questions",
  },
  {
    name: "Payment History",
    icon: <IoWalletOutline size={20} />,
    path: "/dashboard/payment-history",
  },
];

const bottomNavItems = [
  {
    name: "Support",
    icon: <IoHelpCircleOutline size={20} />,
    path: "/dashboard/support",
  }, // Example path
];

const Sidebar = ({ isOpen, onClose }) => {
  const location = useLocation();
  const navigate = useNavigate();
  const { profile } = useProfile();
  const { darkMode } = useDarkMode();

  // Handle navigation and close sidebar on mobile
  const handleLinkClick = () => {
    if (window.innerWidth < 1024) {
      // lg breakpoint in Tailwind
      onClose();
    }
  };

  const handleProfileClick = () => {
    navigate("/dashboard/edit-profile");
    handleLinkClick();
  };

  const handleSignOut = () => {
    localStorage.removeItem("userEmail");
    localStorage.removeItem("userName");
    localStorage.removeItem("userProfile");
    localStorage.removeItem("authToken");
    localStorage.removeItem("isLoggedIn");

    navigate("/");
    handleLinkClick();
    window.dispatchEvent(new Event("userSignedOut"));
  };

  // Base classes for navigation links
  const linkBaseClasses =
    "flex items-center gap-4 p-3 rounded-lg transition-colors";

  // Dynamic classes for active/inactive links, inspired by your admin sidebar
  const getLinkClasses = (path) => {
    const isActive = location.pathname === path;
    if (isActive) {
      return `${linkBaseClasses} ${
        darkMode
          ? "bg-violet-900/50 text-violet-300"
          : "bg-violet-100 text-violet-600"
      } font-semibold`;
    }
    return `${linkBaseClasses} ${
      darkMode
        ? "text-gray-300 hover:bg-gray-700 hover:text-white"
        : "text-gray-600 hover:bg-gray-100 hover:text-gray-900"
    }`;
  };

  return (
    <>
      {/* Mobile overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"
          onClick={onClose}
        />
      )}

      {/* Sidebar Navigation */}
      <nav
        className={`
          w-72 h-screen border-r flex flex-col z-50 fixed lg:relative
          transition-transform duration-300 ease-in-out
          ${
            darkMode
              ? "bg-gray-900 border-gray-700"
              : "bg-white border-gray-200"
          }
          ${isOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"}
        `}
      >
        {/* Mobile close button */}
        <div className="lg:hidden flex justify-end p-4">
          <button
            onClick={onClose}
            className={`p-2 rounded-lg transition-colors ${
              darkMode ? "hover:bg-gray-700" : "hover:bg-gray-100"
            }`}
            aria-label="Close sidebar"
          >
            <IoClose
              size={24}
              className={darkMode ? "text-gray-300" : "text-gray-600"}
            />
          </button>
        </div>

        {/* Header with Logo */}
        <div
          className={`p-4 border-b ${
            darkMode ? "border-gray-700" : "border-gray-200"
          }`}
        >
          <div
            className="flex items-center justify-center mb-6 cursor-pointer"
            onClick={() => navigate("/")}
          >
            <img
              src="/image/mainlogo.png"
              alt="Code Brain Logo"
              className={`object-contain ${
                darkMode ? "filter brightness-0 invert" : ""
              }`}
              style={{ width: "220px", height: "auto" }}
            />
          </div>

          {/* Profile Section */}
          <div
            className={`flex items-center gap-3 p-2 rounded-lg cursor-pointer transition-colors ${
              darkMode
                ? "bg-gray-800 hover:bg-gray-700"
                : "bg-gray-100 hover:bg-gray-200"
            }`}
            onClick={handleProfileClick}
          >
            <img
              src={profile.profileImage || "default-avatar.png"}
              alt="User avatar"
              className="w-10 h-10 rounded-full object-cover"
              onError={(e) => {
                e.target.src =
                  "data:image/svg+xml;base64,..."; /* your base64 svg placeholder */
              }}
            />
            <div className="flex-grow min-w-0">
              <span
                className={`font-semibold text-sm truncate ${
                  darkMode ? "text-white" : "text-gray-800"
                }`}
              >
                {profile.name || "Student"}
              </span>
              <p
                className={`text-xs ${
                  darkMode ? "text-gray-400" : "text-gray-500"
                }`}
              >
                View Profile
              </p>
            </div>
            <IoChevronDown
              className={darkMode ? "text-gray-400" : "text-gray-600"}
            />
          </div>
        </div>

        {/* Navigation Links */}
        <div className="flex-grow flex flex-col justify-between p-4">
          <ul className="space-y-1">
            {mainNavItems.map((item) => (
              <li key={item.name}>
                <Link
                  to={item.path}
                  onClick={handleLinkClick}
                  className={getLinkClasses(item.path)}
                >
                  {item.icon}
                  <span>{item.name}</span>
                </Link>
              </li>
            ))}
          </ul>

          {/* Bottom Links */}
          <ul className="space-y-1">
            {bottomNavItems.map((item) => (
              <li key={item.name}>
                <Link
                  to={item.path}
                  onClick={handleLinkClick}
                  className={getLinkClasses(item.path)}
                >
                  {item.icon}
                  <span>{item.name}</span>
                </Link>
              </li>
            ))}
            {/* Sign Out Button */}
            <li>
              <button
                onClick={handleSignOut}
                className={`${linkBaseClasses} w-full ${
                  darkMode
                    ? "text-red-400 hover:bg-red-900/30 hover:text-red-300"
                    : "text-red-600 hover:bg-red-50 hover:text-red-700"
                }`}
              >
                <IoLogOutOutline size={20} />
                <span>Sign Out</span>
              </button>
            </li>
          </ul>
        </div>
      </nav>
    </>
  );
};

export default Sidebar;
