import React, { useState, useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { useDarkMode } from '../context/DarkModeContext';

// Import the new components
import Sidebar from '../componentsdash/sidebar'; // Assuming this is the new sidebar from the previous request
import Header from '../componentsdash/header';   // The new Header component from above

const DashboardLayout = () => {
  // Use a single state for sidebar visibility
  const [isSidebarOpen, setSidebarOpen] = useState(window.innerWidth >= 1024);
  const { darkMode } = useDarkMode();
  const location = useLocation();

  // Close mobile sidebar on route change
  useEffect(() => {
    if (window.innerWidth < 1024) {
      setSidebarOpen(false);
    }
  }, [location.pathname]);

  // Adjust sidebar visibility on window resize
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 1024) {
        setSidebarOpen(false);
      } else {
        setSidebarOpen(true);
      }
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const toggleSidebar = () => {
    setSidebarOpen(!isSidebarOpen);
  };

  return (
    <div className={`flex h-screen overflow-hidden ${
      darkMode ? 'bg-gray-900 text-gray-200' : 'bg-gray-50 text-gray-800'
    }`}>
      {/* The Sidebar component now uses the simpler isOpen/onClose props.
        It handles its own mobile vs desktop presentation internally.
      */}
      <Sidebar isOpen={isSidebarOpen} onClose={toggleSidebar} />

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Header (replaces the old Navbar) */}
        <Header onSidebarToggle={toggleSidebar} />

        {/* Scrollable Main Content */}
        <main className="flex-1 overflow-y-auto p-4 lg:p-8">
          {/* Outlet renders the active child route */}
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default DashboardLayout;