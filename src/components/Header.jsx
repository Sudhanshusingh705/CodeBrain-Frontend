import React, { useState, useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import SignupModal from "./SignupModal";
import ProfileAvatar from "./ProfileAvatar";
import DemoModal from "../pages/DemoModal";
import { useDarkMode } from "../context/DarkModeContext";
import { useAuth } from "../context/AuthContext";

const Header = () => {
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);
  const [menuOpen, setMenuOpen] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [showDemoModal, setShowDemoModal] = useState(false);
  const { darkMode, toggleDarkMode } = useDarkMode();
  const { isAuthenticated } = useAuth(); // Get authentication state from context
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth <= 768);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
    // Close mobile menu on page navigation
    setMenuOpen(false);
  }, [location]);

  useEffect(() => {
    // Prevent body scroll when a modal is open
    document.body.classList.toggle("modal-open", showModal || showDemoModal);
    return () => document.body.classList.remove("modal-open");
  }, [showModal, showDemoModal]);

  const handleContactClick = (e) => {
    if (location.pathname !== "/") {
      navigate("/");
      setTimeout(() => {
        document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
      }, 100);
      return;
    }
    e.preventDefault();
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
  };

  // Dynamic classes based on dark mode
  const headerClasses = `${
    darkMode ? "bg-gray-900 border-gray-700" : "bg-white border-gray-300"
  } border-b font-roboto sticky top-0 z-50 w-full transition-colors duration-300`;

  const logoTextClasses = `flex items-center font-semibold text-2xl ${
    darkMode ? "text-white" : "text-blue-900"
  } transition-colors duration-300`;

  const menuButtonClasses = `${
    isMobile ? "block" : "hidden"
  } text-2xl bg-transparent border-none cursor-pointer ${
    darkMode ? "text-white" : "text-blue-900"
  } transition-colors duration-300`;

  const navLinkClasses = `no-underline ${
    darkMode
      ? "text-gray-200 hover:text-white"
      : "text-blue-900 hover:text-blue-800"
  } hover:scale-105 transition-all duration-300 py-2 px-1`;

  const toggleButtonClasses = `p-2 rounded-full ${
    darkMode ? "hover:bg-gray-700" : "hover:bg-gray-200"
  } transition-colors duration-300`;

  const demoButtonClasses = `bg-transparent ${
    darkMode
      ? "text-blue-400 border-blue-400 hover:bg-blue-900/20"
      : "text-blue-500 border-blue-500 hover:bg-blue-50"
  } border-2 rounded-lg px-4 py-2 cursor-pointer text-sm font-semibold transition-colors duration-300`;

  const signupButtonClasses = `${
    darkMode ? "bg-blue-600 hover:bg-blue-700" : "bg-blue-500 hover:bg-blue-600"
  } text-white border-none rounded-lg px-4 py-2 cursor-pointer text-sm font-semibold transition-colors duration-300`;

  return (
    <header className={headerClasses}>
      <div className="flex justify-between items-center px-6 py-3 flex-wrap">
        <div className={logoTextClasses}>
          <Link to="/" className="flex items-center">
            <img
              src="/image/mainlogo.png"
              alt="Logo"
              className={`h-12 mr-2.5 ${
                darkMode ? "filter brightness-0 invert" : ""
              } transition-all duration-300`}
            />
          </Link>
        </div>

        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className={menuButtonClasses}
          aria-label="Toggle Menu"
        >
          ☰
        </button>

        <nav
          className={`${isMobile ? (menuOpen ? "flex" : "hidden") : "flex"} ${
            isMobile
              ? "flex-col items-start mt-2.5 w-full"
              : "flex-row items-center"
          } gap-4 text-lg font-semibold`}
        >
          <Link to="/" className={navLinkClasses}>Home</Link>
          <Link to="/course" className={navLinkClasses}>Courses</Link>
          <Link to="/specializations" className={navLinkClasses}>Blogs</Link>
          <Link to="/testimonials" className={navLinkClasses}>Workshops</Link>
          <Link to="/#contact" onClick={handleContactClick} className={navLinkClasses}>Contact Us</Link>
          <Link to="/about" className={navLinkClasses}>About Us</Link>
        </nav>

        {/* Desktop Buttons */}
        {!isMobile && (
          <div className="flex gap-2.5 items-center">
            <button onClick={toggleDarkMode} className={toggleButtonClasses} aria-label="Toggle Dark Mode">
              {darkMode ? '☀️' : '🌙'}
            </button>
            <button className={demoButtonClasses} onClick={() => setShowDemoModal(true)}>Book a Demo</button>
            {isAuthenticated ? (
              <ProfileAvatar />
            ) : (
              <button className={signupButtonClasses} onClick={() => setShowModal(true)}>Signup</button>
            )}
          </div>
        )}
      </div>

      {/* Mobile Buttons */}
      {isMobile && menuOpen && (
        <div className="flex gap-2.5 items-center px-6 pb-3">
          <button onClick={toggleDarkMode} className={toggleButtonClasses} aria-label="Toggle Dark Mode">
            {darkMode ? '☀️' : '🌙'}
          </button>
          <button className={demoButtonClasses} onClick={() => setShowDemoModal(true)}>Book a Demo</button>
          {isAuthenticated ? (
            <ProfileAvatar />
          ) : (
            <button className={signupButtonClasses} onClick={() => setShowModal(true)}>Signup</button>
          )}
        </div>
      )}

      {showModal && <SignupModal onClose={() => setShowModal(false)} />}
      <DemoModal isOpen={showDemoModal} onClose={() => setShowDemoModal(false)} darkMode={darkMode} />
    </header>
  );
};

export default Header;