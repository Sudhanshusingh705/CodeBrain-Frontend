// App.jsx
import React from "react";
import "./App.css";
import { Routes, Route } from "react-router-dom";
import HomePagee from "./components/HomePagee";
import AboutPage from "./pages/AboutPage";
import Coursespage from "./pages/Coursespage";
import BlogArticlePage from "./pages/BlogArticlePage";
import BlogPage from "./pages/Blogpa";
import Testimon from "./pages/Testimon";

import EnrollNow from "./components/EnrollNow";
import CourseDetails from "./components/CourseDetails";
import Checkout from "./components/Checkout";
import AuthSection from "./components/AuthSection";
import PurchaseSuccess from "./componentsdash/PurchaseSuccess";

import ReferAFriend from './components/ReferAFriend';
import HelpSupport from './components/HelpSupport';
import Notifications from './components/Notifications';
import Wishlist from './components/Wishlist';

// Dashboard components
import DashboardLayout from "./layout/dashboard";
import { StudyMaterials } from "./pagesdash/StudyMaterials";
import { Questions } from "./pagesdash/Questions";
import { CoursePage } from "./pagesdash/CoursePage";
import Certificate from "./pagesdash/Certificate";
import QuizResultHistory from "./pagesdash/QuizResultHistory";
import DashPanel from "./pagesdash/DashPanel";
import InsideCourse from "./pagesdash/InsideCourse";
import CourseCards from "./componentsdash/CourseCards";
import EditProfile from "./pagesdash/EditProfile";
import CartPage from "./pagesdash/CartPage";
import AssignmentsPage from "./pagesdash/AssignmentsPage";
import PaymentHistory from "./pagesdash/PaymentHistory"; // Add this import

// Admin components
import AdminAppWrapper from "./Dashboards/AdminAppWrapper";
import TrainerAppWrapper from "./Dashboards/TrainerAppWrapper";
import AdminDashboard from "./Dashboards/dashboard/DashboardContent";
import AdminCourses from "./admin/pages/Courses";
import AdminUsers from "./admin/pages/Users";
import AdminEnrollments from "./admin/pages/Enrollments";
import AdminAnalytics from "./admin/pages/Analytics";

// Import blog data
// import blogData from "./data/blogdata";
import { ProfileProvider } from "./context/ProfileContext";
import { CartProvider } from "./context/CartContext";
import { DarkModeProvider } from "./context/DarkModeContext";

const App = () => {
  return (
    <DarkModeProvider>
      <ProfileProvider>
        <CartProvider>
          <div className="app-container">
            <Routes>
              {/* Main Website Routes */}
              <Route path="/" element={<HomePagee />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="/Course" element={<Coursespage />} />
              <Route path="/courses" element={<Coursespage />} />
              <Route
                path="/specializations/:id"
                element={<BlogArticlePage />}
              />
              <Route path="/specializations" element={<BlogPage />} />
              <Route path="/testimonials" element={<Testimon />} />
              <Route path="/enroll-now" element={<EnrollNow />} />
              <Route path="/courses/:id" element={<CourseDetails />} />
              <Route path="/checkout" element={<Checkout />} />
              <Route path="/purchase-success" element={<PurchaseSuccess />} />
              <Route path="/cart" element={<CartPage />} />

              <Route path="/refer-friend" element={<ReferAFriend />} />
              <Route path="/help-support" element={<HelpSupport />} />
              <Route path="/notifications" element={<Notifications />} />
              <Route path="/wishlist" element={<Wishlist />} />


              {/* Dashboard Routes */}
              <Route path="/dashboard" element={<DashboardLayout />}>
                <Route index element={<DashPanel />} />
                <Route path="overview" element={<DashPanel />} />
                <Route path="study-materials" element={<StudyMaterials />} />
                <Route path="certificate" element={<Certificate />} />
                <Route path="questions" element={<Questions />} />
                <Route path="courses" element={<CourseCards />} />
                <Route path="courses/:id" element={<InsideCourse />} />
                <Route
                  path="courses/:id/assignments"
                  element={<AssignmentsPage />}
                />
                <Route path="quizresult" element={<QuizResultHistory />} />
                <Route path="edit-profile" element={<EditProfile />} />
                <Route path="cart" element={<CartPage />} />
                <Route
                  path="payment-history"
                  element={<PaymentHistory />}
                />{" "}
                {/* Add this route */}
              </Route>

              {/* Admin Routes */}
              <Route path="/admin/*" element={<AdminAppWrapper />} />

              {/* Trainer Routes */}
              <Route path="/trainer/*" element={<TrainerAppWrapper />} />

              {/* Legacy Admin Routes - keeping for backward compatibility */}
              <Route path="/admin-legacy" element={<AdminDashboard />}>
                <Route index element={<AdminDashboard />} />
                <Route path="courses" element={<AdminCourses />} />
                <Route path="users" element={<AdminUsers />} />
                <Route path="enrollments" element={<AdminEnrollments />} />
                <Route path="analytics" element={<AdminAnalytics />} />
              </Route>

              {/* 404 Fallback */}
              <Route path="*" element={<NotFound />} />
            </Routes>
          </div>
        </CartProvider>
      </ProfileProvider>
    </DarkModeProvider>
  );
};

// 404 Component
const NotFound = () => {
  return (
    <div className="flex flex-col items-center justify-center h-screen">
      <h1 className="text-4xl font-bold text-gray-800">404 - Page Not Found</h1>
      <p className="mt-4 text-lg text-gray-600">
        The page you're looking for doesn't exist...
      </p>
      <a
        href="/"
        className="mt-6 px-6 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors"
      >
        Return Home
      </a>
    </div>
  );
};

export default App;
