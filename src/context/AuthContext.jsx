import { createContext, useContext, useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../utils/api'; // Make sure you have your api utility

export const AuthContext = createContext(); // <--- ADD 'export' HERE

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [tokens, setTokens] = useState(null);
  const [userRole, setUserRole] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  // On initial load, check for existing user and tokens in local storage
  useEffect(() => {
    try {
      const storedUser = JSON.parse(localStorage.getItem('user'));
      const storedTokens = JSON.parse(localStorage.getItem('tokens'));
      const storedRole = localStorage.getItem('role');

      if (storedUser && storedTokens) {
        setUser(storedUser);
        setTokens(storedTokens);
        setUserRole(storedRole);
      }
    } catch (error) {
      console.error("Failed to parse auth data from localStorage", error);
    } finally {
      setLoading(false);
    }
  }, []);

  // Login function now accepts user data and tokens
  const login = (userData, tokenData) => {
    localStorage.setItem('user', JSON.stringify(userData));
    localStorage.setItem('tokens', JSON.stringify(tokenData));
    localStorage.setItem('role', userData.role); // Assuming role is in userData

    setUser(userData);
    setTokens(tokenData);
    setUserRole(userData.role);

    // Navigate user based on role after login
    if (userData.role === 'admin') {
      navigate('/admin');
    } else if (userData.role === 'trainer') {
        navigate('/trainer');
    }
    // Add other roles or a default redirect if needed
  };

  const loginWithCredentials = async ({ email, password }) => {
    const response = await api.post('/auth/login/', { email, password });
    login(response.data.user, response.data.tokens);
    return response.data;
  };

  const register = async (payload) => {
    const response = await api.post('/auth/register/', payload);
    return response.data;
  };

  const verifyOtp = async ({ email, otp }) => {
    const response = await api.post('/auth/verify-otp/', { email, otp });
    return response.data;
  };

  const forgotPassword = async ({ email }) => {
    const response = await api.post('/auth/forgot-password/', { email });
    return response.data;
  };

  const resetPassword = async ({ email, otp, newPassword }) => {
    const response = await api.post('/auth/reset-password/', {
      email,
      otp,
      new_password: newPassword,
    });
    return response.data;
  };

  // Logout function now calls the API
  const logout = async () => {
    try {
      // Call the logout endpoint with the refresh token
      if (tokens?.refresh) {
        await api.post('/auth/logout/', {
          refresh: tokens.refresh,
        });
      }
    } catch (error) {
      console.error("Logout failed:", error);
      // Still proceed to clear local data even if API call fails
    } finally {
      // Clear all local storage items and state
      localStorage.removeItem('user');
      localStorage.removeItem('tokens');
      localStorage.removeItem('role');

      setUser(null);
      setTokens(null);
      setUserRole(null);

      // Redirect to home page
      navigate('/');
    }
  };

  const changePassword = async (oldPassword, newPassword) => {
    const payload = {
      old_password: oldPassword,
      new_password: newPassword,
    };
    const response = await api.post('/auth/change-password/', payload);
    return response.data;
  };

  // The context value now includes role, tokens, and isAuthenticated flag
  const value = {
    user,
    tokens,
    userRole,
    isAuthenticated: !!tokens, // User is authenticated if tokens exist
    login,
    loginWithCredentials,
    register,
    verifyOtp,
    forgotPassword,
    resetPassword,
    logout,
    changePassword,
    loading
  };

  return (
    <AuthContext.Provider value={value}>
      {!loading && children}
    </AuthContext.Provider>
  );
}

// Custom hook to use the auth context
export function useAuth() {
  return useContext(AuthContext);
}
