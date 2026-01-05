import React from "react";
import { useNavigate } from "react-router-dom";
import {
  FiBookOpen,
  FiUsers,
  FiFileText,
  FiCalendar,
  FiSun,
  FiClock,
  FiTrendingUp,
  FiActivity,
  FiPlay,
  FiUser,
  FiMessageCircle,
  FiAward,
  FiBarChart,
  FiVideo,
} from "react-icons/fi";

/**
 * TrainerDashboardContent Component
 *
 * Main dashboard for trainers showing:
 * - Welcome message with trainer-specific greeting
 * - Live course statistics and metrics
 * - Quick actions for course management
 * - Student engagement overview
 * - Recent activity and schedule
 */

const TrainerDashboardContent = () => {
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

  // Sample trainer data - would come from API
  const trainerStats = {
    liveCourses: 8,
    totalStudents: 342,
    activeContent: 24,
    upcomingClasses: 3,
    avgRating: 4.8,
    completionRate: 92,
    weeklyHours: 18,
    totalEarnings: 12450,
  };

  // Quick action handlers
  const handleQuickAction = (action) => {
    switch (action) {
      case "courses":
        navigate("/trainer/courses");
        break;
      case "students":
        navigate("/trainer/students");
        break;
      case "content":
        navigate("/trainer/content");
        break;
      case "schedule":
        navigate("/trainer/schedule");
        break;
      case "queries":
        navigate("/trainer/queries");
        break;
      default:
        break;
    }
  };

  return (
    <div className="p-4 lg:p-8 pb-8 lg:pb-12 text-gray-800 dark:text-white font-sans transition-colors min-h-screen">
      {/* Welcome Message Box */}
      <div className="bg-gradient-to-r from-green-500 to-blue-600 dark:from-green-600 dark:to-blue-700 rounded-xl p-6 mb-8 lg:mb-10 text-white shadow-lg">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between">
          <div className="mb-4 lg:mb-0">
            <div className="flex items-center space-x-2 mb-2">
              <FiSun className="text-yellow-300" size={24} />
              <h2 className="text-2xl lg:text-3xl font-bold">
                {getCurrentGreeting()}, Trainer! 👨‍🏫
              </h2>
            </div>
            <p className="text-green-100 dark:text-green-200 text-lg">
              Ready to inspire and educate your students today
            </p>
            <div className="flex items-center space-x-4 mt-3 text-green-100 dark:text-green-200">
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
                <FiPlay className="text-green-300" size={20} />
              </div>
              <p className="text-sm text-green-100">Live Courses</p>
              <p className="text-xl font-bold text-green-300">
                {trainerStats.liveCourses}
              </p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4 text-center">
              <div className="flex items-center justify-center mb-2">
                <FiUsers className="text-yellow-300" size={20} />
              </div>
              <p className="text-sm text-green-100">Active Students</p>
              <p className="text-xl font-bold text-yellow-300">
                {trainerStats.totalStudents}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Quick Actions Bar */}
      <div className="bg-white dark:bg-gray-800 rounded-xl p-4 mb-8 lg:mb-10 shadow-sm border border-gray-200 dark:border-gray-700 transition-colors">
        <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-4">
          Quick Actions
        </h3>
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-4">
          <button
            onClick={() => handleQuickAction("courses")}
            className="flex flex-col items-center p-3 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors group"
          >
            <div className="w-10 h-10 bg-green-100 dark:bg-green-900 rounded-full flex items-center justify-center mb-2 group-hover:scale-110 transition-transform">
              <FiBookOpen
                className="text-green-600 dark:text-green-400"
                size={20}
              />
            </div>
            <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
              Courses
            </span>
          </button>
          <button
            onClick={() => handleQuickAction("students")}
            className="flex flex-col items-center p-3 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors group"
          >
            <div className="w-10 h-10 bg-blue-100 dark:bg-blue-900 rounded-full flex items-center justify-center mb-2 group-hover:scale-110 transition-transform">
              <FiUsers className="text-blue-600 dark:text-blue-400" size={20} />
            </div>
            <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
              Students
            </span>
          </button>
          <button
            onClick={() => handleQuickAction("content")}
            className="flex flex-col items-center p-3 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors group"
          >
            <div className="w-10 h-10 bg-purple-100 dark:bg-purple-900 rounded-full flex items-center justify-center mb-2 group-hover:scale-110 transition-transform">
              <FiFileText
                className="text-purple-600 dark:text-purple-400"
                size={20}
              />
            </div>
            <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
              Content
            </span>
          </button>
          <button
            onClick={() => handleQuickAction("schedule")}
            className="flex flex-col items-center p-3 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors group"
          >
            <div className="w-10 h-10 bg-orange-100 dark:bg-orange-900 rounded-full flex items-center justify-center mb-2 group-hover:scale-110 transition-transform">
              <FiCalendar
                className="text-orange-600 dark:text-orange-400"
                size={20}
              />
            </div>
            <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
              Schedule
            </span>
          </button>
          <button
            onClick={() => handleQuickAction("queries")}
            className="flex flex-col items-center p-3 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors group"
          >
            <div className="w-10 h-10 bg-red-100 dark:bg-red-900 rounded-full flex items-center justify-center mb-2 group-hover:scale-110 transition-transform">
              <FiMessageCircle
                className="text-red-600 dark:text-red-400"
                size={20}
              />
            </div>
            <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
              Queries
            </span>
          </button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6 mb-8 lg:mb-10">
        {/* Live Courses Card */}
        <div className="bg-white dark:bg-gray-800 p-4 lg:p-6 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 flex flex-col justify-between transition-colors">
          <div className="flex items-start justify-between mb-4">
            <div className="w-10 h-10 bg-green-100 dark:bg-green-900 rounded-full flex items-center justify-center">
              <FiPlay
                size={20}
                className="text-green-600 dark:text-green-400"
              />
            </div>
            <span className="text-green-600 dark:text-green-400 font-semibold text-sm">
              Active
            </span>
          </div>
          <div>
            <p className="text-2xl lg:text-3xl font-bold text-gray-800 dark:text-white mb-1">
              {trainerStats.liveCourses}
            </p>
            <p className="text-gray-500 dark:text-gray-400 text-sm">
              Live Courses
            </p>
          </div>
        </div>

        {/* Total Students Card */}
        <div className="bg-white dark:bg-gray-800 p-4 lg:p-6 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 flex flex-col justify-between transition-colors">
          <div className="flex items-start justify-between mb-4">
            <div className="w-10 h-10 bg-blue-100 dark:bg-blue-900 rounded-full flex items-center justify-center">
              <FiUsers size={20} className="text-blue-600 dark:text-blue-400" />
            </div>
            <span className="text-green-600 dark:text-green-400 font-semibold text-sm">
              +24 today
            </span>
          </div>
          <div>
            <p className="text-2xl lg:text-3xl font-bold text-gray-800 dark:text-white mb-1">
              {trainerStats.totalStudents}
            </p>
            <p className="text-gray-500 dark:text-gray-400 text-sm">
              Total Students
            </p>
          </div>
        </div>

        {/* Active Content Card */}
        <div className="bg-white dark:bg-gray-800 p-4 lg:p-6 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 flex flex-col justify-between transition-colors">
          <div className="flex items-start justify-between mb-4">
            <div className="w-10 h-10 bg-purple-100 dark:bg-purple-900 rounded-full flex items-center justify-center">
              <FiVideo
                size={20}
                className="text-purple-600 dark:text-purple-400"
              />
            </div>
            <span className="text-green-600 dark:text-green-400 font-semibold text-sm">
              +3 this week
            </span>
          </div>
          <div>
            <p className="text-2xl lg:text-3xl font-bold text-gray-800 dark:text-white mb-1">
              {trainerStats.activeContent}
            </p>
            <p className="text-gray-500 dark:text-gray-400 text-sm">
              Active Content
            </p>
          </div>
        </div>

        {/* Average Rating Card */}
        <div className="bg-white dark:bg-gray-800 p-4 lg:p-6 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 flex flex-col justify-between transition-colors">
          <div className="flex items-start justify-between mb-4">
            <div className="w-10 h-10 bg-yellow-100 dark:bg-yellow-900 rounded-full flex items-center justify-center">
              <FiAward
                size={20}
                className="text-yellow-600 dark:text-yellow-400"
              />
            </div>
            <span className="text-green-600 dark:text-green-400 font-semibold text-sm">
              +0.2 this month
            </span>
          </div>
          <div>
            <p className="text-2xl lg:text-3xl font-bold text-gray-800 dark:text-white mb-1">
              {trainerStats.avgRating}⭐
            </p>
            <p className="text-gray-500 dark:text-gray-400 text-sm">
              Average Rating
            </p>
          </div>
        </div>
      </div>

      {/* Recent Activity & Schedule */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-4 lg:gap-6 mb-8 lg:mb-10">
        {/* Upcoming Classes */}
        <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 overflow-hidden shadow-sm">
          <div className="p-4 sm:p-6 border-b border-gray-200 dark:border-gray-700">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white flex items-center">
              <FiCalendar className="mr-2" size={20} />
              Upcoming Classes
            </h3>
          </div>
          <div className="p-5 sm:p-6">
            <div className="space-y-4">
              <div className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                <div>
                  <h4 className="font-medium text-gray-900 dark:text-white">
                    React Advanced Concepts
                  </h4>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    Today, 2:00 PM - 3:30 PM
                  </p>
                </div>
                <span className="px-2 py-1 bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200 text-xs rounded-full">
                  Live in 2h
                </span>
              </div>
              <div className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                <div>
                  <h4 className="font-medium text-gray-900 dark:text-white">
                    JavaScript Fundamentals
                  </h4>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    Tomorrow, 10:00 AM - 11:30 AM
                  </p>
                </div>
                <span className="px-2 py-1 bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 text-xs rounded-full">
                  Tomorrow
                </span>
              </div>
              <div className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                <div>
                  <h4 className="font-medium text-gray-900 dark:text-white">
                    Node.js Backend Development
                  </h4>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    Dec 21, 3:00 PM - 4:30 PM
                  </p>
                </div>
                <span className="px-2 py-1 bg-purple-100 dark:bg-purple-900 text-purple-800 dark:text-purple-200 text-xs rounded-full">
                  This week
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Recent Student Queries */}
        <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 overflow-hidden shadow-sm">
          <div className="p-4 sm:p-6 border-b border-gray-200 dark:border-gray-700">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white flex items-center">
              <FiMessageCircle className="mr-2" size={20} />
              Recent Queries
            </h3>
          </div>
          <div className="p-5 sm:p-6">
            <div className="space-y-4">
              <div className="flex items-start space-x-3 p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                <div className="w-8 h-8 bg-blue-100 dark:bg-blue-900 rounded-full flex items-center justify-center flex-shrink-0">
                  <FiUser
                    className="text-blue-600 dark:text-blue-400"
                    size={16}
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <h4 className="text-sm font-medium text-gray-900 dark:text-white">
                    Sarah Johnson
                  </h4>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    Question about React hooks implementation...
                  </p>
                  <p className="text-xs text-gray-500 dark:text-gray-500 mt-1">
                    2 hours ago
                  </p>
                </div>
                <span className="px-2 py-1 bg-red-100 dark:bg-red-900 text-red-800 dark:text-red-200 text-xs rounded-full">
                  New
                </span>
              </div>
              <div className="flex items-start space-x-3 p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                <div className="w-8 h-8 bg-green-100 dark:bg-green-900 rounded-full flex items-center justify-center flex-shrink-0">
                  <FiUser
                    className="text-green-600 dark:text-green-400"
                    size={16}
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <h4 className="text-sm font-medium text-gray-900 dark:text-white">
                    Mike Chen
                  </h4>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    Need help with async/await syntax...
                  </p>
                  <p className="text-xs text-gray-500 dark:text-gray-500 mt-1">
                    5 hours ago
                  </p>
                </div>
                <span className="px-2 py-1 bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200 text-xs rounded-full">
                  Answered
                </span>
              </div>
              <div className="flex items-start space-x-3 p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                <div className="w-8 h-8 bg-purple-100 dark:bg-purple-900 rounded-full flex items-center justify-center flex-shrink-0">
                  <FiUser
                    className="text-purple-600 dark:text-purple-400"
                    size={16}
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <h4 className="text-sm font-medium text-gray-900 dark:text-white">
                    Emma Wilson
                  </h4>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    Assignment submission deadline extension...
                  </p>
                  <p className="text-xs text-gray-500 dark:text-gray-500 mt-1">
                    1 day ago
                  </p>
                </div>
                <span className="px-2 py-1 bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 text-xs rounded-full">
                  Reviewed
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TrainerDashboardContent;
