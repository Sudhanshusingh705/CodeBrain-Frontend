import React from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { useTheme } from "../contexts/ThemeContext";
import {
  FiHome,
  FiBookOpen,
  FiUsers,
  FiFileText,
  FiCalendar,
  FiMessageCircle,
  FiSettings,
  FiHelpCircle,
  FiChevronDown,
  FiCodepen,
  FiX,
  FiPlay,
  FiEdit3,
} from "react-icons/fi";

// Updated main navigation items for trainer
const mainNavItems = [
  {
    icon: <FiHome size={20} />,
    name: "Dashboard",
    path: "/trainer",
    badge: null,
  },
  {
    icon: <FiBookOpen size={20} />,
    name: "Courses",
    path: "/trainer/courses",
    badge: "8 Live",
  },
  {
    icon: <FiUsers size={20} />,
    name: "Students",
    path: "/trainer/students",
    badge: "342",
  },
  {
    icon: <FiFileText size={20} />,
    name: "Content",
    path: "/trainer/content",
    badge: null,
  },
  {
    icon: <FiCalendar size={20} />,
    name: "Schedule",
    path: "/trainer/schedule",
    badge: "3 Today",
  },
  {
    icon: <FiMessageCircle size={20} />,
    name: "Queries",
    path: "/trainer/queries",
    badge: "5 New",
  },
  {
    icon: <FiFileText size={20} />,
    name: "Blogs",
    path: "/trainer/blogs",
    badge: "2 Pending",
  },
];

const bottomNavItems = [
  {
    icon: <FiSettings size={20} />,
    name: "Settings",
    path: "/trainer/settings",
  },
  {
    icon: <FiHelpCircle size={20} />,
    name: "Support",
    path: "/trainer/support",
  },
];

/**
 * TrainerSidebar Component
 *
 * Trainer-specific sidebar navigation with options for:
 * - Dashboard (Home)
 * - Courses (Live courses management)
 * - Students (Student management and progress)
 * - Content (Course materials and resources)
 * - Schedule (Class scheduling and calendar)
 * - Queries (Student questions and support)
 * - Settings
 * - Logout
 */

const TrainerSidebar = ({ isOpen, onClose }) => {
  const navigate = useNavigate();
  const location = useLocation();

  const handleNavigation = (path) => {
    navigate(path);
    // Close sidebar on mobile when item is clicked
    if (window.innerWidth < 1024) {
      onClose();
    }
  };

  const handleProfileClick = () => {
    navigate("/trainer/edit-profile");
    // Close sidebar on mobile when profile is clicked
    if (window.innerWidth < 1024) {
      onClose();
    }
  };

  const isActivePath = (path) => {
    if (path === "/trainer") {
      return (
        location.pathname === "/trainer" || location.pathname === "/trainer/"
      );
    }
    return location.pathname.startsWith(path);
  };

  const getBadgeColor = (itemName) => {
    switch (itemName) {
      case "Courses":
        return "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-200";
      case "Students":
        return "bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-200";
      case "Schedule":
        return "bg-orange-100 text-orange-800 dark:bg-orange-900/30 dark:text-orange-200";
      case "Queries":
        return "bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-200";
      default:
        return "bg-gray-100 text-gray-800 dark:bg-gray-900/30 dark:text-gray-200";
    }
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

      {/* Sidebar */}
      <nav
        className={`
        w-64 h-screen bg-white dark:bg-gray-800 border-r border-gray-200 dark:border-gray-700 flex flex-col z-50
        fixed lg:fixed
        transition-all duration-300 ease-in-out
        ${isOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"}
      `}
      >
        {/* Mobile close button */}
        <div className="lg:hidden flex justify-end p-4">
          <button
            onClick={onClose}
            className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
            aria-label="Close sidebar"
          >
            <FiX size={24} className="text-gray-600 dark:text-gray-300" />
          </button>
        </div>

        {/* Header */}
        <div className="p-4 border-b border-gray-200 dark:border-gray-700">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-7 h-7 bg-gradient-to-r from-green-500 to-blue-600 rounded-lg flex items-center justify-center">
              <FiCodepen size={18} className="text-white" />
            </div>
            <h1 className="text-xl font-bold text-gray-800 dark:text-white">
              Trainer Portal
            </h1>
          </div>
          <button
            onClick={handleProfileClick}
            className="w-full flex items-center gap-2.5 p-2 rounded-lg bg-gray-100 dark:bg-gray-700 cursor-pointer hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors group"
          >
            <div className="w-8 h-8 bg-gradient-to-r from-green-500 to-blue-600 rounded-full flex items-center justify-center">
              <span className="text-white font-semibold text-xs">JD</span>
            </div>
            <div className="flex-grow text-left">
              <span className="font-medium text-gray-800 dark:text-white block text-sm">
                John Doe
              </span>
              <div className="flex items-center space-x-1">
                <FiPlay className="text-green-500" size={10} />
                <span className="text-xs text-green-600 dark:text-green-400 font-medium">
                  Live
                </span>
              </div>
            </div>
            <FiEdit3
              className="text-gray-600 dark:text-gray-300 opacity-0 group-hover:opacity-100 transition-opacity"
              size={16}
            />
          </button>
        </div>

        {/* Navigation */}
        <div className="flex-grow flex flex-col p-4 overflow-y-auto">
          <div className="flex-grow">
            <ul className="space-y-1">
              {mainNavItems.map((item) => {
                const isActive = isActivePath(item.path);
                return (
                  <li key={item.name}>
                    <button
                      onClick={() => handleNavigation(item.path)}
                      className={`w-full flex items-center gap-4 p-3 rounded-lg transition-colors ${
                        isActive
                          ? "bg-green-100 dark:bg-green-900 text-green-600 dark:text-green-400 font-semibold"
                          : "text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 hover:text-gray-900 dark:hover:text-white"
                      }`}
                    >
                      <div className="flex items-center gap-4 flex-1">
                        {item.icon}
                        <span>{item.name}</span>
                      </div>
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>

          <div className="mt-4 pt-4 border-t border-gray-200 dark:border-gray-700">
            <ul className="space-y-1">
              {bottomNavItems.map((item) => {
                const isActive = isActivePath(item.path);
                return (
                  <li key={item.name}>
                    <button
                      onClick={() => handleNavigation(item.path)}
                      className={`w-full flex items-center gap-4 p-3 rounded-lg transition-colors ${
                        isActive
                          ? "bg-green-100 dark:bg-green-900 text-green-600 dark:text-green-400 font-semibold"
                          : "text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 hover:text-gray-900 dark:hover:text-white"
                      }`}
                    >
                      {item.icon}
                      <span>{item.name}</span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>

        {/* Status indicator */}
        <div className="px-4 py-3 bg-green-50 dark:bg-green-900/20 border-t border-green-200 dark:border-green-800">
          <div className="flex items-center space-x-2">
            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
            <span className="text-xs text-green-700 dark:text-green-300 font-medium">
              Online - Ready to teach
            </span>
          </div>
        </div>
      </nav>
    </>
  );
};

export default TrainerSidebar;
