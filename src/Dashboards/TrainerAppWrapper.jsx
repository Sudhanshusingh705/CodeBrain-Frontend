import React, { useState } from "react";
import { Routes, Route, Navigate, useLocation } from "react-router-dom";
import { ThemeProvider } from "./contexts/ThemeContext";
import { ScheduleProvider } from "../context/ScheduleContext";
import TrainerSidebar from "./layout/TrainerSidebar";
import Header from "./layout/Header";
import TrainerDashboardContent from "./dashboard/TrainerDashboardContent";
import TrainerCoursesPage from "./courses/TrainerCoursesPage";
import TrainerStudentsPage from "./students/TrainerStudentsPage";
import TrainerContentPage from "./courses/TrainerContentPage";
import TrainerSchedulePage from "./schedule/TrainerSchedulePage";
import TrainerQueriesPage from "./queries/TrainerQueriesPage";
import TrainerBlogsPage from "./blogs/TrainerBlogsPage";
import EditProfile from "../pagesdash/EditProfile.jsx";
import { FiSettings } from "react-icons/fi";

// Simple ComingSoon component
const ComingSoon = ({ title, description, icon: Icon }) => (
  <div className="bg-white dark:bg-gray-800 rounded-2xl p-10 text-center text-lg font-medium border border-gray-200 dark:border-gray-700 text-gray-800 dark:text-white transition-colors">
    {Icon && <Icon className="mx-auto mb-4 h-12 w-12 text-gray-400" />}
    <h3 className="text-xl font-semibold mb-2">{title}</h3>
    {description && (
      <p className="text-gray-600 dark:text-gray-400">{description}</p>
    )}
  </div>
);

/**
 * TrainerAppWrapper Component
 *
 * Main application component for the Trainer Dashboard (without Router wrapper)
 * Features:
 * - React Router for navigation (uses parent router)
 * - Responsive layout with sidebar and header
 * - Theme context for dark mode support
 * - Trainer-specific routing and navigation
 */

const TrainerAppWrapper = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const location = useLocation();

  const toggleSidebar = () => {
    setSidebarOpen(!sidebarOpen);
  };

  const closeSidebar = () => {
    setSidebarOpen(false);
  };

  // Get page title and subtitle based on current route
  const getPageInfo = (pathname) => {
    switch (true) {
      case pathname === "/trainer" || pathname === "/trainer/":
        return {
          title: "Trainer Dashboard",
          subtitle: "Welcome back! Here's your teaching overview today.",
        };
      case pathname.includes("/trainer/courses"):
        return {
          title: "My Courses",
          subtitle: "Manage your live courses and track student progress.",
        };
      case pathname.includes("/trainer/students"):
        return {
          title: "Students",
          subtitle: "Manage your students and track their learning journey.",
        };
      case pathname.includes("/trainer/content"):
        return {
          title: "Content Management",
          subtitle: "Create and organize your course materials and resources.",
        };
      case pathname.includes("/trainer/schedule"):
        return {
          title: "Schedule",
          subtitle: "Manage your class schedule and upcoming sessions.",
        };
      case pathname.includes("/trainer/queries"):
        return {
          title: "Student Queries",
          subtitle: "Respond to student questions and provide support.",
        };
      case pathname.includes("/trainer/blogs"):
        return {
          title: "My Blogs",
          subtitle: "Create, manage, and track your blog posts.",
        };
      case pathname.includes("/trainer/settings"):
        return {
          title: "Settings",
          subtitle: "Configure your trainer preferences and account settings.",
        };
      default:
        return {
          title: "Trainer Dashboard",
          subtitle: "Welcome back! Here's your teaching overview today.",
        };
    }
  };

  const { title, subtitle } = getPageInfo(location.pathname);

  return (
    <ThemeProvider>
      <ScheduleProvider>
        <div className="flex min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors">
          {/* Sidebar */}
          <TrainerSidebar isOpen={sidebarOpen} onClose={closeSidebar} />

          {/* Main content area */}
          <div className="flex-1 flex flex-col lg:ml-64">
            {/* Header */}
            <Header
              title={title}
              subtitle={subtitle}
              onMenuClick={toggleSidebar}
            />

            {/* Main content */}
            <main className="flex-1 bg-gray-50 dark:bg-gray-900 transition-colors">
              <Routes>
                {/* Dashboard */}
                <Route path="/" element={<TrainerDashboardContent />} />

                {/* Courses */}
                <Route path="/courses" element={<TrainerCoursesPage />} />

                {/* Students */}
                <Route path="/students" element={<TrainerStudentsPage />} />

                {/* Content */}
                <Route path="/content" element={<TrainerContentPage />} />

                {/* Schedule */}
                <Route path="/schedule" element={<TrainerSchedulePage />} />

                {/* Queries */}
                <Route path="/queries" element={<TrainerQueriesPage />} />

                {/* Blogs */}
                <Route path="/blogs" element={<TrainerBlogsPage />} />

                {/* Settings */}
                <Route
                  path="/settings"
                  element={
                    <ComingSoon
                      title="Settings"
                      description="Configure your trainer profile, preferences, and account settings."
                      icon={FiSettings}
                    />
                  }
                />

                {/* Edit Profile */}
                <Route path="/edit-profile" element={<EditProfile />} />
              </Routes>
            </main>
          </div>
        </div>
      </ScheduleProvider>
    </ThemeProvider>
  );
};

export default TrainerAppWrapper;
