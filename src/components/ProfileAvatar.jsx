import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { useProfile } from '../context/ProfileContext';
import { useDarkMode } from '../context/DarkModeContext';
import { useAuth } from '../context/AuthContext';

const ProfileAvatar = () => {
  const [showDropdown, setShowDropdown] = useState(false);
  const [notificationCount, setNotificationCount] = useState(3);
  const navigate = useNavigate();
  const dropdownRef = useRef(null);
  const buttonRef = useRef(null);
  const { profile } = useProfile();
  const { darkMode } = useDarkMode();
  // 1. Get userRole from the context
  const { user, logout, userRole } = useAuth();

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        dropdownRef.current && !dropdownRef.current.contains(event.target) &&
        buttonRef.current && !buttonRef.current.contains(event.target)
      ) {
        setShowDropdown(false);
      }
    };
    const handleEscapeKey = (event) => {
      if (event.key === 'Escape') setShowDropdown(false);
    };
    if (showDropdown) {
      document.addEventListener('mousedown', handleClickOutside);
      document.addEventListener('keydown', handleEscapeKey);
    }
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleEscapeKey);
    };
  }, [showDropdown]);

  const getInitials = (firstName, lastName) => {
    if (!firstName) return 'U';
    const firstInitial = firstName.charAt(0);
    const lastInitial = lastName ? lastName.charAt(0) : '';
    return `${firstInitial}${lastInitial}`.toUpperCase();
  };

  const handleNavigation = (path) => {
    setShowDropdown(false);
    navigate(path);
  };

  // 2. Determine the correct dashboard path based on the user's role
  const dashboardPath = userRole === 'admin' ? '/admin' : userRole === 'trainer' ? '/trainer' : '/dashboard';

  const userName = user ? `${user.first_name} ${user.last_name}` : 'User';
  const userEmail = user ? user.email : 'user@example.com';
  const initials = user ? getInitials(user.first_name, user.last_name) : 'U';

  return (
    <div className="relative">
      <button
        ref={buttonRef}
        aria-label="User menu"
        aria-expanded={showDropdown}
        aria-haspopup="true"
        onClick={() => setShowDropdown(!showDropdown)}
        className={`relative w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 text-white font-semibold text-sm flex items-center justify-center shadow-lg hover:shadow-xl transition-all duration-200 border-2 focus:outline-none focus:ring-2 focus:ring-purple-400 md:w-12 md:h-12 ${darkMode ? 'border-gray-700' : 'border-white'}`}
      >
        {profile?.profileImage ? (
          <img src={profile.profileImage} alt={userName} className="w-full h-full rounded-full object-cover" />
        ) : (
          initials
        )}
        {notificationCount > 0 && (
          <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center border-2 border-white">
            {notificationCount}
          </span>
        )}
      </button>

      {showDropdown && (
        <>
          <div className={`fixed inset-0 z-40 md:hidden ${darkMode ? 'bg-black/50' : 'bg-black/30'}`} onClick={() => setShowDropdown(false)} aria-hidden="true" />
          <div
            ref={dropdownRef}
            className={`fixed bottom-0 left-0 right-0 w-full rounded-t-2xl shadow-2xl z-50 md:absolute md:bottom-auto md:top-full md:right-0 md:left-auto md:mt-2 md:rounded-xl md:shadow-lg md:w-auto md:min-w-[280px] ${darkMode ? 'bg-gray-900 border border-gray-700' : 'bg-white border-gray-200'}`}
            role="menu"
            aria-orientation="vertical"
          >
            <div className={`p-4 border-b flex items-center gap-3 ${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-gray-50 border-gray-200'}`}>
              <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 text-white font-semibold text-lg flex items-center justify-center shrink-0">
                {profile?.profileImage ? <img src={profile.profileImage} alt={userName} className="w-full h-full rounded-full object-cover" /> : initials}
              </div>
              <div>
                <div className={`font-semibold truncate ${darkMode ? 'text-white' : 'text-gray-900'}`}>{userName}</div>
                <div className={`text-sm truncate ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>{userEmail}</div>
              </div>
            </div>

            {/* 3. Conditionally render menu items based on userRole */}
            {userRole === 'admin' || userRole === 'trainer' ? (
              // Menu for Admin and Trainer
              <div className="py-2">
                <button onClick={() => handleNavigation(dashboardPath)} className={`w-full px-4 py-3 text-left flex items-center gap-3 ${darkMode ? 'text-gray-200 hover:bg-gray-700' : 'text-gray-700 hover:bg-gray-50'}`} role="menuitem">
                  <span>Dashboard</span>
                </button>
                <button onClick={logout} className={`w-full px-4 py-3 text-left flex items-center gap-3 ${darkMode ? 'text-red-400 hover:bg-red-900/30' : 'text-red-600 hover:bg-red-50'}`} role="menuitem">
                  <span>Sign Out</span>
                </button>
              </div>
            ) : (
              // Default menu for Students
              <>
                <div className="py-2">
                  <button onClick={() => handleNavigation(dashboardPath)} className={`w-full px-4 py-3 text-left flex items-center gap-3 ${darkMode ? 'text-gray-200 hover:bg-gray-700' : 'text-gray-700 hover:bg-gray-50'}`} role="menuitem">
                    <span>Dashboard</span>
                  </button>
                  <button onClick={() => handleNavigation('/cart')} className={`w-full px-4 py-3 text-left flex items-center gap-3 ${darkMode ? 'text-gray-200 hover:bg-gray-700' : 'text-gray-700 hover:bg-gray-50'}`} role="menuitem">
                    <span>Cart</span>
                  </button>
                  <button onClick={() => handleNavigation('/wishlist')} className={`w-full px-4 py-3 text-left flex items-center gap-3 ${darkMode ? 'text-gray-200 hover:bg-gray-700' : 'text-gray-700 hover:bg-gray-50'}`} role="menuitem">
                    <span>Wishlist</span>
                  </button>
                </div>
                <div className={`border-t ${darkMode ? 'border-gray-700' : 'border-gray-200'}`}>
                  <button onClick={() => handleNavigation('/help-support')} className={`w-full px-4 py-3 text-left flex items-center gap-3 ${darkMode ? 'text-gray-200 hover:bg-gray-700' : 'text-gray-700 hover:bg-gray-50'}`} role="menuitem">
                    <span>Help & Support</span>
                  </button>
                  <button onClick={logout} className={`w-full px-4 py-3 text-left flex items-center gap-3 ${darkMode ? 'text-red-400 hover:bg-red-900/30' : 'text-red-600 hover:bg-red-50'}`} role="menuitem">
                    <span>Sign Out</span>
                  </button>
                </div>
              </>
            )}
          </div>
        </>
      )}
    </div>
  );
};

export default ProfileAvatar;