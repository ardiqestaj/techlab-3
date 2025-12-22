import { createContext, useContext, useState, useEffect } from 'react';
import { authAPI, userAPI } from '../services/api';

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

// Simple JWT decoder (without verification, just for getting payload)
const decodeToken = (token) => {
  try {
    const base64Url = token.split('.')[1];
    const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
    const jsonPayload = decodeURIComponent(
      atob(base64)
        .split('')
        .map((c) => '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2))
        .join('')
    );
    return JSON.parse(jsonPayload);
  } catch (error) {
    return null;
  }
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  const fetchUserProfile = async () => {
    try {
      const response = await userAPI.getMe();
      const userData = response.data.data;
      setUser(userData);
      localStorage.setItem('user', JSON.stringify(userData));
      return userData;
    } catch (error) {
      console.error('Error fetching user profile:', error);
      return null;
    }
  };

  useEffect(() => {
    const token = localStorage.getItem('token');
    const storedUser = localStorage.getItem('user');
    
    if (token) {
      const decoded = decodeToken(token);
      if (decoded && decoded.id) {
        // If we have a stored user, use it temporarily
        if (storedUser) {
          setUser(JSON.parse(storedUser));
        }
        // Fetch fresh user data
        fetchUserProfile().then((userData) => {
          if (!userData && storedUser) {
            // If fetch fails but we have stored user, use it
            setUser(JSON.parse(storedUser));
          }
          setLoading(false);
        });
      } else {
        setLoading(false);
      }
    } else {
      setLoading(false);
    }
  }, []);

  const login = async (email, password) => {
    try {
      const response = await authAPI.login(email, password);
      const { token } = response.data;
      
      localStorage.setItem('token', token);
      
      // Decode token to get user info
      const decoded = decodeToken(token);
      if (decoded) {
        // Fetch full user profile
        const userData = await fetchUserProfile();
        if (userData) {
          return { success: true };
        }
      }
      
      // Fallback: create basic user object from token
      const basicUser = {
        email,
        role: decoded?.role || 'user',
        _id: decoded?.id,
      };
      localStorage.setItem('user', JSON.stringify(basicUser));
      setUser(basicUser);
      return { success: true };
    } catch (error) {
      return {
        success: false,
        message: error.response?.data?.message || 'Login failed',
      };
    }
  };

  const logout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setUser(null);
  };

  const isAdmin = () => user?.role === 'admin';
  const isModerator = () => user?.role === 'moderator' || user?.role === 'admin';
  const isUser = () => user?.role === 'user' || user?.role === 'moderator' || user?.role === 'admin';

  return (
    <AuthContext.Provider
      value={{
        user,
        login,
        logout,
        isAdmin,
        isModerator,
        isUser,
        loading,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

