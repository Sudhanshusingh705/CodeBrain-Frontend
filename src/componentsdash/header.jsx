import React from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { useDarkMode } from "../context/DarkModeContext";
import { FiMenu, FiSun, FiMoon, FiShoppingCart, FiBell } from "react-icons/fi";

// Helper function to get a user-friendly title from the URL path
const getTitleFromPath = (path) => {
  if (path.includes("/study-materials")) return "Study Materials";
  if (path.includes("/courses")) return "My Courses";
  if (path.includes("/questions")) return "Code Challenges";
  if (path.includes("/payment-history")) return "Payment History";
  if (path.includes("/cart")) return "My Cart";
  if (path.includes("/edit-profile")) return "Edit Profile";
  return "Dashboard";
};

const Header = ({ onSidebarToggle }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const { getCartItemsCount } = useCart();
  const { darkMode, toggleDarkMode } = useDarkMode();

  const cartItemCount = getCartItemsCount();
  const notificationCount = 5; // Example notification count
  const pageTitle = getTitleFromPath(location.pathname);
  const pageSubtitle =
    pageTitle === "Dashboard"
      ? `Good evening, Student! 👋`
      : `Manage your ${pageTitle.toLowerCase()}.`;

  const toggleButtonClasses = `p-2 rounded-full ${
    darkMode ? "hover:bg-gray-700" : "hover:bg-gray-200"
  } transition-colors duration-300`;

  return (
    <header
      className={`px-3 py-2 border-b h-14 sm:h-16 sm:px-6 md:px-8 lg:px-10 transition-colors duration-300 ${
        darkMode
          ? "bg-gray-900 border-gray-700 text-gray-100"
          : "bg-white border-gray-200 text-gray-900"
      }`}
    >
      <div className="flex justify-between items-center">
        {/* Left Side: Title and Hamburger Menu */}
        <div className="flex items-center gap-4">
          <button
            onClick={onSidebarToggle}
            className={`p-2 rounded-full transition sm:hidden ${
              darkMode
                ? "hover:bg-gray-800 text-gray-300"
                : "hover:bg-gray-100 text-gray-700"
            }`}
            aria-label="Toggle sidebar"
          >
            <FiMenu size={22} className={`${darkMode ? "text-gray-300" : "text-gray-600"}`} />
          </button>
          <div>
            <h1 className={`text-xl lg:text-2xl font-bold  ${darkMode ? "text-white" : "text-gray-900"}`}>
              {pageTitle}
            </h1>
            <p className={`hidden sm:block  text-sm ${darkMode ? "text-gray-400" : "text-gray-500"}`}>
              {pageSubtitle}
            </p>
          </div>
        </div>

        {/* Right Side: Actions and Icons */}
        <div className="flex items-center gap-2 lg:gap-4">
          <button
            onClick={toggleDarkMode}
            className={toggleButtonClasses}
            aria-label={
              darkMode ? "Switch to light mode" : "Switch to dark mode"
            }
          >
            {darkMode ? (
              <FiSun size={20} className="text-yellow-400" />
            ) : (
              <FiMoon size={20} className="text-gray-600" />
            )}
          </button>

          <button
            onClick={() => navigate("/dashboard/cart")}
            className={`relative p-2 rounded-full  transition-colors ${darkMode ? "hover:bg-gray-700" : "hover:bg-gray-100"}`}
            aria-label="Open cart"
          >
            <FiShoppingCart
              size={20}
              className={`  ${darkMode ? "text-gray-300" : "text-gray-600"}`}
            />
            {cartItemCount > 0 && (
              <span className="absolute top-0 right-0 w-4 h-4 bg-red-500 text-white text-[10px] rounded-full flex items-center justify-center">
                {cartItemCount}
              </span>
            )}
          </button>

          <button
            className="relative p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
            aria-label="View notifications"
          >
            <FiBell size={20} className={`${darkMode ? "text-gray-300" : "text-gray-600"}`} />
            {notificationCount > 0 && (
              <span className="absolute top-0 right-0 w-4 h-4 bg-red-500 text-white text-[10px] rounded-full flex items-center justify-center">
                {notificationCount}
              </span>
            )}
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;
