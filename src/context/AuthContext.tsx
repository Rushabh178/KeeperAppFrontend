import { createContext, useContext, useState } from 'react';
import axios from 'axios';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem('user');
    return savedUser ? JSON.parse(savedUser) : null;
  });

  const [token, setToken] = useState(() => localStorage.getItem('token') || null);

  const signIn = async (email, password) => {
    try {
      const response = await axios.post('http://localhost:8080/public/login', {
        userName: email, // ✅ FIXED: match backend naming
        password: password,
      });

      const { token, username } = response.data;

      localStorage.setItem('token', token);
      localStorage.setItem('user', JSON.stringify({ email: username }));

      setUser({ email: username });
      setToken(token);
    } catch (error) {
      console.error('Login failed:', error.response?.data || error.message);
      throw new Error(
        error.response?.data?.message || error.response?.data || 'Login failed'
      );
    }
  };

  const signOut = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setUser(null);
    setToken(null);
  };

  const isAuthenticated = !!token;

  return (
    <AuthContext.Provider value={{ user, token, isAuthenticated, signIn, signOut }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
