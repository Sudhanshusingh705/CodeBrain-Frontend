import React, { useState } from "react";
import { Routes, Route, useNavigate, useLocation } from "react-router-dom";
import { ThemeProvider } from "./contexts/ThemeContext";
import Sidebar from "./layout/Sidebar.jsx";
import Header from "./layout/Header.jsx";
import DashboardContent from "./dashboard/DashboardContent.jsx";
import CoursesPage from "./courses/CoursesPage.jsx";
import CreateCoursePage from "./courses/CreateCoursePage.jsx";
import UserProfilePage from "./profile/UserProfilePage.jsx";
import ReviewPage from "./reviews/ReviewPage.jsx";
import AddFAQPage from "./faq/AddFAQPage.jsx";
import BlogsPage from "./blogs/BlogsPage.jsx";
import ContactUsPage from "./contactus/ContactUsPage.jsx";
import DemoRequestsPage from "./demos/DemoRequestsPage.jsx";
import StudentBookingsPage from "./demos/StudentBookingsPage.jsx";
import CourseAssignmentsPage from "./assignments/CourseAssignmentsPage.jsx";
import WorkshopsPage from "./workshops/WorkshopsPage.jsx";
import PreviousWorkPage from "./previouswork/PreviousWorkPage.jsx";
import EditProfile from "../pagesdash/EditProfile.jsx";

// A simple component for placeholder content
const ComingSoon = ({ title }) => (
  <div className="bg-white dark:bg-gray-800 rounded-2xl p-10 text-center text-lg font-medium border border-gray-200 dark:border-gray-700 text-gray-800 dark:text-white transition-colors">
    {title} - Content Coming Soon
  </div>
);

// Main App Layout Component (without Router wrapper)
const AdminAppWrapper = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  const toggleSidebar = () => {
    setSidebarOpen(!sidebarOpen);
  };

  const closeSidebar = () => {
    setSidebarOpen(false);
  };

  // Get current route to determine active tab
  const getCurrentRoute = () => {
    const path = location.pathname;
    switch (true) {
      case path === "/admin" || path === "/admin/":
        return "Dashboard";
      case path.includes("/admin/courses"):
        return "Courses";
      case path.includes("/admin/create-course"):
        return "Create Course";
      case path.includes("/admin/course-assignments"):
        return "Course Assignments";
      case path.includes("/admin/users"):
        return "User Profile";
      case path.includes("/admin/reviews"):
        return "Add Review";
      case path.includes("/admin/faq"):
        return "Add FAQ";
      case path.includes("/admin/blogs"):
        return "Blogs";
      case path.includes("/admin/contact-us"):
        return "Contact Us";
      case path.includes("/admin/demo-requests"):
        return "Demo Requests";
      case path.includes("/admin/workshops"):
        return "Workshops";
      case path.includes("/admin/previous-work"):
        return "Previous Work";
      default:
        return "Dashboard";
    }
  };

  // Get page title and subtitle based on current route
  const getPageInfo = () => {
    const currentRoute = getCurrentRoute();
    switch (currentRoute) {
      case "Dashboard":
        return {
          title: "Admin Dashboard",
          subtitle: "Welcome back! Here's what's happening today.",
        };
      case "Courses":
        return {
          title: "Courses",
          subtitle: "Manage and organize all your educational courses.",
        };
      case "Create Course":
        return {
          title: "Create Course",
          subtitle: "Add a new course to your educational platform.",
        };
      case "Course Assignments":
        return {
          title: "Course Assignments",
          subtitle:
            "Assign trainers to live courses and manage instructor workloads.",
        };
      case "User Profile":
        return {
          title: "User Management",
          subtitle: "Manage users, roles, and permissions.",
        };
      case "Add Review":
        return {
          title: "Review Management",
          subtitle: "Manage and moderate course reviews and ratings.",
        };
      case "Add FAQ":
        return {
          title: "FAQ Management",
          subtitle:
            "Create and manage frequently asked questions for your website.",
        };
      case "Blogs":
        return {
          title: "Blog Management",
          subtitle:
            "Manage all blog posts, approve submissions, and create new content.",
        };
      case "Contact Us":
        return {
          title: "Contact Submissions",
          subtitle: "View and manage contact form submissions from users.",
        };
      case "Demo Requests":
        return {
          title: "Demo Requests",
          subtitle:
            "Manage demo class requests and schedule sessions with students.",
        };
      case "Workshops":
        return {
          title: "Workshop Management",
          subtitle:
            "Create and manage upcoming workshops with trainer assignments.",
        };
      case "Previous Work":
        return {
          title: "Previous Work",
          subtitle: "Create and manage past training programs and workshops.",
        };
      default:
        return {
          title: "Admin Dashboard",
          subtitle: "Welcome back! Here's what's happening today.",
        };
    }
  };

  const { title, subtitle } = getPageInfo();
  const currentRoute = getCurrentRoute();

  // Check if we're on a full-screen page
  const isFullScreenPage = location.pathname.includes("/admin/create-course");

  return (
    <ThemeProvider>
      <div className="flex min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors">
        {/* Only show sidebar and header when not on full-screen pages */}
        {!isFullScreenPage && (
          <>
            {/* Sidebar */}
            <Sidebar
              activeTab={currentRoute}
              setActiveTab={(tab) => {
                // Map tab names to routes
                const routeMap = {
                  Dashboard: "/admin",
                  Courses: "/admin/courses",
                  "Create Course": "/admin/create-course",
                  "Course Assignments": "/admin/course-assignments",
                  "User Profile": "/admin/users",
                  "Add Review": "/admin/reviews",
                  "Add FAQ": "/admin/faq",
                  Blogs: "/admin/blogs",
                  "Contact Us": "/admin/contact-us",
                  "Demo Requests": "/admin/demo-requests",
                  Workshops: "/admin/workshops",
                  "Previous Work": "/admin/previous-work",
                };
                navigate(routeMap[tab] || "/admin");
              }}
              isOpen={sidebarOpen}
              onClose={closeSidebar}
            />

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
                  <Route path="/" element={<DashboardContent />} />
                  <Route
                    path="/courses"
                    element={
                      <CoursesPage
                        onCreateCourse={() => navigate("/admin/create-course")}
                        onEditCourse={(courseData) => {
                          console.log("Editing course:", courseData);
                          navigate("/admin/create-course", {
                            state: { editingCourse: courseData },
                          });
                        }}
                      />
                    }
                  />
                  <Route
                    path="/users"
                    element={
                      <UserProfilePage
                        onNavigateHome={() => navigate("/admin")}
                      />
                    }
                  />
                  <Route
                    path="/reviews"
                    element={
                      <ReviewPage onNavigateHome={() => navigate("/admin")} />
                    }
                  />
                  <Route
                    path="/faq"
                    element={
                      <AddFAQPage onNavigateHome={() => navigate("/admin")} />
                    }
                  />
                  <Route
                    path="/blogs"
                    element={
                      <BlogsPage onNavigateHome={() => navigate("/admin")} />
                    }
                  />
                  <Route
                    path="/contact-us"
                    element={
                      <ContactUsPage
                        onNavigateHome={() => navigate("/admin")}
                      />
                    }
                  />
                  <Route
                    path="/demo-requests"
                    element={
                      <DemoRequestsPage
                        onNavigateHome={() => navigate("/admin")}
                      />
                    }
                  />
                  <Route
                    path="/student-bookings"
                    element={
                      <StudentBookingsPage
                        onNavigateHome={() => navigate("/admin")}
                      />
                    }
                  />
                  <Route
                    path="/course-assignments"
                    element={
                      <CourseAssignmentsPage
                        onNavigateHome={() => navigate("/admin")}
                      />
                    }
                  />
                  <Route
                    path="/workshops"
                    element={
                      <WorkshopsPage
                        onNavigateHome={() => navigate("/admin")}
                      />
                    }
                  />
                  <Route
                    path="/previous-work"
                    element={
                      <PreviousWorkPage
                        onNavigateHome={() => navigate("/admin")}
                      />
                    }
                  />
                  <Route path="/edit-profile" element={<EditProfile />} />
                </Routes>
              </main>
            </div>
          </>
        )}

        {/* Full-screen pages */}
        {isFullScreenPage && (
          <Routes>
            <Route
              path="/create-course"
              element={
                <CreateCoursePage onNavigateHome={() => navigate("/admin")} />
              }
            />
          </Routes>
        )}
      </div>
    </ThemeProvider>
  );
};

export default AdminAppWrapper;
