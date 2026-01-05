// src/Dashboards/layout/Header.jsx
import React from "react";
import {
  FiBell,
  FiSettings,
  FiChevronDown,
  FiMenu,
  FiSun,
  FiMoon,
} from "react-icons/fi";
import { useTheme } from "../contexts/ThemeContext"; // Use dashboard ThemeContext

const Header = ({
  title = "Dashboard",
  subtitle = "Welcome back! Here's what's happening today.",
  onMenuClick,
  showMenuButton = true,
}) => {
  const { isDark, toggleTheme } = useTheme(); // Use the correct hook from dashboard context

  return (
    <div className="bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 px-4 lg:px-8 py-4 transition-colors">
      <div className="flex justify-between items-center">
        <div className="flex items-center space-x-4">
          {/* Hamburger Menu - Only visible on mobile/tablet */}
          {showMenuButton && (
            <button
              onClick={onMenuClick}
              className="lg:hidden p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
              aria-label="Toggle sidebar"
            >
              <FiMenu size={24} className="text-gray-600 dark:text-gray-300" />
            </button>
          )}
          <div>
            <h1 className="text-2xl lg:text-3xl font-bold mb-1 text-gray-800 dark:text-white">
              {title}
            </h1>
            <p className="text-gray-500 dark:text-gray-400 text-sm lg:text-base">
              {subtitle}
            </p>
          </div>
        </div>

        {/* Right side - User info and actions */}
        <div className="flex items-center space-x-2 lg:space-x-4">
          {/* Notification and Settings icons - Hidden on very small screens */}
          <div className="hidden sm:flex items-center space-x-2 lg:space-x-4">
            <FiBell
              size={20}
              className="text-gray-500 dark:text-gray-400 cursor-pointer hover:text-gray-900 dark:hover:text-gray-100 transition-colors"
            />
            <FiSettings
              size={20}
              className="text-gray-500 dark:text-gray-400 cursor-pointer hover:text-gray-900 dark:hover:text-gray-100 transition-colors"
            />
          </div>

          {/* Dark Mode Toggle */}
          <button
            onClick={toggleTheme}
            className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
            aria-label={`Switch to ${isDark ? "light" : "dark"} mode`}
          >
            {isDark ? (
              <FiSun
                size={20}
                className="text-yellow-500 hover:text-yellow-600 transition-colors"
              />
            ) : (
              <FiMoon
                size={20}
                className="text-gray-600 hover:text-gray-800 transition-colors"
              />
            )}
          </button>
        </div>
      </div>
    </div>
  );
};

export default Header;
