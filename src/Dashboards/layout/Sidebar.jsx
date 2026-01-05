import React from "react";
import { useNavigate, useLocation } from "react-router-dom";
import {
  FiGrid, // For Dashboard
  FiBookOpen, // For Courses
  FiPlus, // For Create Course
  FiUser, // For User Profile
  FiMessageSquare, // For Add Review
  FiInfo, // For Add FAQ
  FiFileText, // For Blogs
  FiMail, // For Contact Us
  FiCalendar, // For Demo Requests
  FiUsers, // For Course Assignments
  FiTool, // For Workshops
  FiBriefcase, // For Previous Work
  FiChevronDown,
  FiCodepen,
  FiX, // For close button
  FiEdit3,
} from "react-icons/fi";

// Updated main navigation items
const mainNavItems = [
  { icon: <FiGrid size={20} />, name: "Dashboard" },
  { icon: <FiBookOpen size={20} />, name: "Courses" },
  { icon: <FiUsers size={20} />, name: "Course Assignments" },
  { icon: <FiTool size={20} />, name: "Workshops" },
  { icon: <FiBriefcase size={20} />, name: "Previous Work" },
  { icon: <FiUser size={20} />, name: "User Profile" },
  { icon: <FiMessageSquare size={20} />, name: "Add Review" },
  { icon: <FiInfo size={20} />, name: "Add FAQ" },
  { icon: <FiFileText size={20} />, name: "Blogs" },
  { icon: <FiMail size={20} />, name: "Contact Us" },
  { icon: <FiCalendar size={20} />, name: "Demo Requests" },
];

const Sidebar = ({ activeTab, setActiveTab, isOpen, onClose }) => {
  const navigate = useNavigate();
  const location = useLocation();

  // Determine if we're in admin or trainer dashboard
  const isAdminDashboard = location.pathname.startsWith("/admin");
  const profileEditPath = isAdminDashboard
    ? "/admin/edit-profile"
    : "/trainer/edit-profile";

  const handleProfileClick = () => {
    navigate(profileEditPath);
    // Close sidebar on mobile when profile is clicked
    if (window.innerWidth < 1024) {
      onClose();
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
            <FiCodepen size={28} className="text-gray-800 dark:text-white" />
            <h1 className="text-xl font-bold text-gray-800 dark:text-white">
              Code Brain
            </h1>
          </div>
          <button
            onClick={handleProfileClick}
            className="w-full flex items-center gap-2.5 p-2 rounded-lg bg-gray-100 dark:bg-gray-700 cursor-pointer hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors group"
          >
            <img
              src="https://i.pravatar.cc/40?u=scott"
              alt="User avatar"
              className="w-8 h-8 rounded-full"
            />
            <span className="font-medium text-gray-800 dark:text-white flex-grow text-left">
              Scott M.
            </span>
            <FiEdit3
              className="text-gray-600 dark:text-gray-300 opacity-0 group-hover:opacity-100 transition-opacity"
              size={16}
            />
          </button>
        </div>

        {/* Navigation */}
        <div className="flex-grow p-4 overflow-y-auto">
          <ul className="space-y-1">
            {mainNavItems.map((item) => (
              <li key={item.name}>
                <a
                  href="#"
                  onClick={(e) => {
                    e.preventDefault();
                    setActiveTab(item.name);
                    // Close sidebar on mobile when item is clicked
                    if (window.innerWidth < 1024) {
                      onClose();
                    }
                  }}
                  className={`flex items-center gap-4 p-3 rounded-lg transition-colors ${
                    activeTab === item.name
                      ? "bg-violet-100 dark:bg-violet-900 text-violet-600 dark:text-violet-400 font-semibold"
                      : "text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 hover:text-gray-900 dark:hover:text-white"
                  }`}
                >
                  {item.icon}
                  <span>{item.name}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </nav>
    </>
  );
};

export default Sidebar;
