import React from "react";
import { useNavigate } from "react-router-dom";
import { EarningsChart, UsersChart } from "../ui/charts"; // Import the new chart components
import {
  FiDollarSign,
  FiBookOpen,
  FiUsers,
  FiUser,
  FiSun,
  FiClock,
  FiTrendingUp,
  FiCalendar,
  FiStar,
  FiActivity,
} from "react-icons/fi";

const DashboardContent = () => {
  const navigate = useNavigate();

  // Get current time for greeting
  const getCurrentGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return "Good morning";
    if (hour < 17) return "Good afternoon";
    return "Good evening";
  };

  // Get current date
  const getCurrentDate = () => {
    const options = {
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric",
    };
    return new Date().toLocaleDateString("en-US", options);
  };

  // Quick action handlers
  const handleQuickAction = (action) => {
    switch (action) {
      case "add-course":
        navigate("/admin/create-course");
        break;
      case "manage-users":
        navigate("/admin/users");
        break;
      case "reviews":
        navigate("/admin/reviews");
        break;
      case "analytics":
        // Stay on dashboard for analytics view
        // Could scroll to charts section or show analytics modal
        document.querySelector(".charts-section")?.scrollIntoView({
          behavior: "smooth",
        });
        break;
      default:
        break;
    }
  };

  return (
    <div className="p-4 lg:p-8 text-gray-800 dark:text-white font-sans transition-colors">
      {/* Welcome Message Box */}
      <div className="bg-gradient-to-r from-blue-500 to-purple-600 dark:from-blue-600 dark:to-purple-700 rounded-xl p-6 mb-6 lg:mb-8 text-white shadow-lg">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between">
          <div className="mb-4 lg:mb-0">
            <div className="flex items-center space-x-2 mb-2">
              <FiSun className="text-yellow-300" size={24} />
              <h2 className="text-2xl lg:text-3xl font-bold">
                {getCurrentGreeting()}, Admin! 👋
              </h2>
            </div>
            <p className="text-blue-100 dark:text-blue-200 text-lg">
              Welcome back to your admin dashboard
            </p>
            <div className="flex items-center space-x-4 mt-3 text-blue-100 dark:text-blue-200">
              <div className="flex items-center space-x-1">
                <FiCalendar size={16} />
                <span className="text-sm">{getCurrentDate()}</span>
              </div>
              <div className="flex items-center space-x-1">
                <FiClock size={16} />
                <span className="text-sm">
                  {new Date().toLocaleTimeString("en-US", {
                    hour: "2-digit",
                    minute: "2-digit",
                  })}
                </span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4 lg:gap-6">
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4 text-center">
              <div className="flex items-center justify-center mb-2">
                <FiTrendingUp className="text-green-300" size={20} />
              </div>
              <p className="text-sm text-blue-100">Today's Growth</p>
              <p className="text-xl font-bold text-green-300">+12.5%</p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4 text-center">
              <div className="flex items-center justify-center mb-2">
                <FiActivity className="text-yellow-300" size={20} />
              </div>
              <p className="text-sm text-blue-100">Active Users</p>
              <p className="text-xl font-bold text-yellow-300">1,247</p>
            </div>
          </div>
        </div>

        {/* Trainer Portal Access Button */}

      </div>

      {/* Quick Actions Bar */}
      <div className="bg-white dark:bg-gray-800 rounded-xl p-4 mb-6 shadow-sm border border-gray-200 dark:border-gray-700 transition-colors">
        <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-4">
          Quick Actions
        </h3>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          <button
            onClick={() => handleQuickAction("add-course")}
            className="flex flex-col items-center p-3 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors group"
          >
            <div className="w-10 h-10 bg-blue-100 dark:bg-blue-900 rounded-full flex items-center justify-center mb-2 group-hover:scale-110 transition-transform">
              <FiBookOpen
                className="text-blue-600 dark:text-blue-400"
                size={20}
              />
            </div>
            <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
              Add Course
            </span>
          </button>
          <button
            onClick={() => handleQuickAction("manage-users")}
            className="flex flex-col items-center p-3 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors group"
          >
            <div className="w-10 h-10 bg-green-100 dark:bg-green-900 rounded-full flex items-center justify-center mb-2 group-hover:scale-110 transition-transform">
              <FiUsers
                className="text-green-600 dark:text-green-400"
                size={20}
              />
            </div>
            <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
              Manage Users
            </span>
          </button>
          <button
            onClick={() => handleQuickAction("reviews")}
            className="flex flex-col items-center p-3 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors group"
          >
            <div className="w-10 h-10 bg-purple-100 dark:bg-purple-900 rounded-full flex items-center justify-center mb-2 group-hover:scale-110 transition-transform">
              <FiStar
                className="text-purple-600 dark:text-purple-400"
                size={20}
              />
            </div>
            <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
              Reviews
            </span>
          </button>
          <button
            onClick={() => handleQuickAction("analytics")}
            className="flex flex-col items-center p-3 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors group"
          >
            <div className="w-10 h-10 bg-orange-100 dark:bg-orange-900 rounded-full flex items-center justify-center mb-2 group-hover:scale-110 transition-transform">
              <FiActivity
                className="text-orange-600 dark:text-orange-400"
                size={20}
              />
            </div>
            <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
              Analytics
            </span>
          </button>
        </div>
      </div>
      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6 mb-6 lg:mb-10">
        {/* Total Earnings Card */}
        <div className="bg-white dark:bg-gray-800 p-4 lg:p-6 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 flex flex-col justify-between transition-colors">
          <div className="flex items-start justify-between mb-4">
            <div className="w-10 h-10 bg-green-100 dark:bg-green-900 rounded-full flex items-center justify-center">
              <FiDollarSign
                size={20}
                className="text-green-600 dark:text-green-400"
              />
            </div>
            <span className="text-green-600 dark:text-green-400 font-semibold text-sm">
              +12.5%
            </span>
          </div>
          <div>
            <p className="text-2xl lg:text-3xl font-bold text-gray-800 dark:text-white mb-1">
              $89,420
            </p>
            <p className="text-gray-500 dark:text-gray-400 text-sm">
              Total Earnings
            </p>
          </div>
        </div>

        {/* Total Courses Card */}
        <div className="bg-white dark:bg-gray-800 p-4 lg:p-6 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 flex flex-col justify-between transition-colors">
          <div className="flex items-start justify-between mb-4">
            <div className="w-10 h-10 bg-blue-100 dark:bg-blue-900 rounded-full flex items-center justify-center">
              <FiBookOpen
                size={20}
                className="text-blue-600 dark:text-blue-400"
              />
            </div>
            <span className="text-green-600 dark:text-green-400 font-semibold text-sm">
              +8.2%
            </span>
          </div>
          <div>
            <p className="text-2xl lg:text-3xl font-bold text-gray-800 dark:text-white mb-1">
              1,247
            </p>
            <p className="text-gray-500 dark:text-gray-400 text-sm">
              Total Courses
            </p>
          </div>
        </div>

        {/* Total Users Card */}
        <div className="bg-white dark:bg-gray-800 p-4 lg:p-6 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 flex flex-col justify-between transition-colors">
          <div className="flex items-start justify-between mb-4">
            <div className="w-10 h-10 bg-purple-100 dark:bg-purple-900 rounded-full flex items-center justify-center">
              <FiUsers
                size={20}
                className="text-purple-600 dark:text-purple-400"
              />
            </div>
            <span className="text-green-600 dark:text-green-400 font-semibold text-sm">
              +15.3%
            </span>
          </div>
          <div>
            <p className="text-2xl lg:text-3xl font-bold text-gray-800 dark:text-white mb-1">
              2,850
            </p>
            <p className="text-gray-500 dark:text-gray-400 text-sm">
              Total Users
            </p>
          </div>
        </div>

        {/* Total Trainers Card */}
        <div className="bg-white dark:bg-gray-800 p-4 lg:p-6 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 flex flex-col justify-between transition-colors">
          <div className="flex items-start justify-between mb-4">
            <div className="w-10 h-10 bg-orange-100 dark:bg-orange-900 rounded-full flex items-center justify-center">
              <FiUser
                size={20}
                className="text-orange-600 dark:text-orange-400"
              />
            </div>
            <span className="text-green-600 dark:text-green-400 font-semibold text-sm">
              +5.7%
            </span>
          </div>
          <div>
            <p className="text-2xl lg:text-3xl font-bold text-gray-800 dark:text-white mb-1">
              186
            </p>
            <p className="text-gray-500 dark:text-gray-400 text-sm">
              Total Trainers
            </p>
          </div>
        </div>
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-4 lg:gap-6 charts-section">
        <div className="bg-white dark:bg-gray-800 p-4 lg:p-6 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 transition-colors">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-4 space-y-2 sm:space-y-0">
            <h3 className="text-lg font-semibold text-gray-800 dark:text-white">
              Total Earnings
            </h3>

          </div>
          <div className="h-48 sm:h-56 lg:h-64">
            <EarningsChart />
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 p-4 lg:p-6 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 transition-colors">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-4 space-y-2 sm:space-y-0">
            <h3 className="text-lg font-semibold text-gray-800 dark:text-white">
              Total Users
            </h3>
          </div>
          <div className="h-48 sm:h-56 lg:h-64">
            <UsersChart />
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardContent;
