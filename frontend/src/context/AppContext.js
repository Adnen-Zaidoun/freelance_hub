import React, { createContext, useContext, useState, useEffect } from 'react';
import ApiService from '../services/api';

// Fallback storage in case AsyncStorage fails to initialize
const fallbackStorage = {};
let AsyncStorage = null;

// Lazy load AsyncStorage to avoid bridge initialization issues
const getAsyncStorage = async () => {
  if (AsyncStorage === null) {
    try {
      AsyncStorage = (await import('@react-native-async-storage/async-storage')).default;
    } catch (e) {
      console.warn('AsyncStorage import failed:', e);
      AsyncStorage = false; // Mark as unavailable
    }
  }
  return AsyncStorage;
};

const safeAsyncStorage = {
  getItem: async (key) => {
    try {
      const storage = await getAsyncStorage();
      if (!storage) return fallbackStorage[key] || null;
      return await storage.getItem(key);
    } catch (e) {
      console.warn('AsyncStorage getItem failed, using fallback:', e);
      return fallbackStorage[key] || null;
    }
  },
  setItem: async (key, value) => {
    try {
      const storage = await getAsyncStorage();
      if (!storage) {
        fallbackStorage[key] = value;
        return;
      }
      return await storage.setItem(key, value);
    } catch (e) {
      console.warn('AsyncStorage setItem failed, using fallback:', e);
      fallbackStorage[key] = value;
    }
  },
  removeItem: async (key) => {
    try {
      const storage = await getAsyncStorage();
      if (!storage) {
        delete fallbackStorage[key];
        return;
      }
      return await storage.removeItem(key);
    } catch (e) {
      console.warn('AsyncStorage removeItem failed, using fallback:', e);
      delete fallbackStorage[key];
    }
  },
};

const AppContext = createContext();

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};

export const AppProvider = ({ children }) => {
  const [applications, setApplications] = useState([]);
  const [user, setUser] = useState(null);
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [notifications, setNotifications] = useState([]);

  // Initialize app - check for stored token
  useEffect(() => {
    initializeApp();
  }, []);

  const initializeApp = async () => {
    try {
      const token = await safeAsyncStorage.getItem('authToken');
      const savedUser = await safeAsyncStorage.getItem('userData');
      
      console.log('AppContext - Initialize: token exists:', !!token);
      console.log('AppContext - Initialize: savedUser:', savedUser);
      
      if (token && savedUser) {
        ApiService.setToken(token);
        const rawUser = JSON.parse(savedUser);
        // Normalize user to ensure both role and userType are set consistently
        const normalizedUser = {
          ...rawUser,
          role: rawUser?.role || rawUser?.userType,
          userType: rawUser?.userType || rawUser?.role,
        };
        console.log('AppContext - Initialize: parsed userData:', rawUser);
        console.log('AppContext - Initialize: normalized user:', normalizedUser);
        setUser(normalizedUser);
        // Persist normalized user back to storage if changed
        await safeAsyncStorage.setItem('userData', JSON.stringify(normalizedUser));
        // TEMPORARILY DISABLED: Try to get fresh profile data
        // The profile endpoint doesn't exist in backend, so skip this for now
        console.log('AppContext - Initialize: Skipping profile fetch, using cached data:', normalizedUser);
      }
    } catch (error) {
      console.error('App initialization error:', error);
      await safeAsyncStorage.removeItem('authToken');
      await safeAsyncStorage.removeItem('userData');
    } finally {
      setLoading(false);
    }
  };

  // Auth functions
  const login = async (credentials) => {
    try {
      console.log('AppContext - Login credentials:', credentials);
      const response = await ApiService.login(credentials);
      console.log('AppContext - Full login response:', response);
      const { user, token } = response.data;
      
      console.log('AppContext - Login response user:', user);
      console.log('AppContext - User role:', user?.role);
      console.log('AppContext - User object keys:', Object.keys(user || {}));
      
      const normalizedUser = {
        ...user,
        role: user?.role || user?.userType,
        userType: user?.userType || user?.role,
      };
      
      await safeAsyncStorage.setItem('authToken', token);
      await safeAsyncStorage.setItem('userData', JSON.stringify(normalizedUser));
      console.log('AppContext - Stored user data:', JSON.stringify(normalizedUser));
      
      ApiService.setToken(token);
      setUser(normalizedUser);
      console.log('AppContext - Set user in state:', normalizedUser);
      
      return response;
    } catch (error) {
      console.error('AppContext - Login error:', error);
      throw error;
    }
  };

  const register = async (userData) => {
    try {
      const response = await ApiService.register(userData);
      const { user, token } = response.data;
      
      console.log('AppContext - Register response user:', user);
      console.log('AppContext - User role:', user?.role);
      
      const normalizedUser = {
        ...user,
        role: user?.role || user?.userType,
        userType: user?.userType || user?.role,
      };
      
      await safeAsyncStorage.setItem('authToken', token);
      await safeAsyncStorage.setItem('userData', JSON.stringify(normalizedUser));
      ApiService.setToken(token);
      setUser(normalizedUser);
      
      return response;
    } catch (error) {
      console.error('AppContext - Register error:', JSON.stringify(error));
      throw error;
    }
  };

  const logout = async () => {
    try {
      await ApiService.logout();
    } catch (error) {
      console.error('Logout error:', error);
    } finally {
      await safeAsyncStorage.removeItem('authToken');
      await safeAsyncStorage.removeItem('userData');
      ApiService.setToken(null);
      setUser(null);
      setJobs([]);
      setApplications([]);
      setNotifications([]);
    }
  };

  // Role switching function
  const switchUserRole = async (newRole) => {
    try {
      const updatedUser = { ...user, role: newRole, userType: newRole };
      console.log('AppContext - Switching role to:', newRole);
      console.log('AppContext - Updated user:', updatedUser);
      await safeAsyncStorage.setItem('userData', JSON.stringify(updatedUser));
      setUser(updatedUser);
      return updatedUser;
    } catch (error) {
      console.error('Role switch error:', error);
      throw error;
    }
  };

  // Job functions
  const fetchJobs = async (filters = {}) => {
    try {
      const response = await ApiService.getJobs(filters);
      setJobs(response.data.jobs);
      return response;
    } catch (error) {
      console.error('Fetch jobs error:', error);
      throw error;
    }
  };

  const addJob = async (jobData) => {
    try {
      const response = await ApiService.createJob(jobData);
      setJobs(prev => [response.data.job, ...prev]);
      return response;
    } catch (error) {
      console.error('Add job error:', error);
      throw error;
    }
  };

  const updateJob = async (id, updates) => {
    try {
      const response = await ApiService.updateJob(id, updates);
      setJobs(prev => 
        prev.map(job => job.id === id ? { ...job, ...updates } : job)
      );
      return response;
    } catch (error) {
      console.error('Update job error:', error);
      throw error;
    }
  };

  // Application functions
  const fetchApplications = async () => {
    try {
      const response = await ApiService.getMyApplications();
      setApplications(response.data.applications);
      return response;
    } catch (error) {
      console.error('Fetch applications error:', error);
      throw error;
    }
  };

  const addApplication = async (applicationData) => {
    try {
      const response = await ApiService.applyToJob(applicationData);
      setApplications(prev => [response.data.application, ...prev]);
      return response;
    } catch (error) {
      console.error('Add application error:', error);
      throw error;
    }
  };

  const updateApplication = async (id, updates) => {
    try {
      const response = await ApiService.updateApplicationStatus(id, updates.status);
      setApplications(prev => 
        prev.map(app => app.id === id ? { ...app, ...updates } : app)
      );
      return response;
    } catch (error) {
      console.error('Update application error:', error);
      throw error;
    }
  };

  // Notification functions
  const fetchNotifications = async () => {
    try {
      const response = await ApiService.getNotifications();
      setNotifications(response.data.notifications);
      return response;
    } catch (error) {
      console.error('Fetch notifications error:', error);
      throw error;
    }
  };

  const markNotificationRead = async (id) => {
    try {
      await ApiService.markNotificationRead(id);
      setNotifications(prev =>
        prev.map(notif => notif.id === id ? { ...notif, is_read: true } : notif)
      );
    } catch (error) {
      console.error('Mark notification read error:', error);
    }
  };

  const value = {
    // State
    user,
    jobs,
    applications,
    notifications,
    loading,
    
    // Auth functions
    login,
    register,
    logout,
    switchUserRole,
    
    // Job functions
    fetchJobs,
    addJob,
    updateJob,
    
    // Application functions
    fetchApplications,
    addApplication,
    updateApplication,
    
    // Notification functions
    fetchNotifications,
    markNotificationRead,
    
    // Legacy functions (for backward compatibility)
    setUser,
    setJobs,
    setApplications,
  };

  return (
    <AppContext.Provider value={value}>
      {children}
    </AppContext.Provider>
  );
};

