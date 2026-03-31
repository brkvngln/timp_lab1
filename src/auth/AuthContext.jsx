import React, { createContext, useContext, useState, useEffect } from 'react';
import axios from 'axios';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // check user on start
  useEffect(() => {
    const saved = localStorage.getItem('currentUser');
    if (saved) {
      setUser(JSON.parse(saved));
    }
    setLoading(false);
  }, []);

  // register
  const register = async (email, password) => {
    setError(null);
    try {
      const usersResponse = await axios.get('http://localhost:5000/users');
      const exists = usersResponse.data.some((u) => u.email === email);

      if (exists) {
        throw new Error('email already exists');
      }

      if (!email || !password) {
        throw new Error('enter email and password');
      }
      if (!email.includes('@')) {
        throw new Error('invalid email');
      }
      if (password.length < 6) {
        throw new Error('password must be at least 6 characters');
      }

      const newUser = {
        email,
        password,
      };
      const response = await axios.post('http://localhost:5000/users', newUser);
      setUser(response.data);
      localStorage.setItem('currentUser', JSON.stringify(response.data));
      return response.data;
    } catch (err) {
      setError(err.message || 'registration error');
      console.error('error:', err);
      throw err;
    }
  };

  // login
  const login = async (email, password) => {
    setError(null);
    try {
      if (!email || !password) {
        throw new Error('enter email and password');
      }

      const usersResponse = await axios.get('http://localhost:5000/users');
      const found = usersResponse.data.find(
        (u) => u.email === email && u.password === password
      );

      if (!found) {
        throw new Error('invalid email or password');
      }

      setUser(found);
      localStorage.setItem('currentUser', JSON.stringify(found));
      return found;
    } catch (err) {
      setError(err.message || 'login error');
      console.error('error:', err);
      throw err;
    }
  };

  // logout
  const logout = () => {
    setUser(null);
    localStorage.removeItem('currentUser');
    setError(null);
  };

  const value = {
    user,
    loading,
    error,
    login,
    register,
    logout,
    isAuthenticated: !!user,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth нужен AuthProvider');
  }
  return context;
};

