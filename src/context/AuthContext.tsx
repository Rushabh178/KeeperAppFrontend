import { createContext, useContext, useState } from 'react';
import axios from 'axios';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem('user');
    return savedUser ? JSON.parse(savedUser) : null;
  });

  const [token, setToken] = useState(() => localStorage.getItem('token') || null);

  // Configure Axios interceptors for auto-refresh
  axios.interceptors.request.use(
    config => {
      const token = localStorage.getItem('token');
      if (token) config.headers.Authorization = `Bearer ${token}`;
      return config;
    }
  );

  axios.interceptors.response.use(
    response => response,
    async error => {
      const originalRequest = error.config;
      if (error.response?.status === 403 && !originalRequest._retry) {
        originalRequest._retry = true;
        try {
          const refreshToken = localStorage.getItem('refreshToken');
          if (!refreshToken) throw new Error('No refresh token available');

          const response = await axios.post('http://localhost:8080/public/refresh-token', { refreshToken });
          const { accessToken, refreshToken: newRefreshToken } = response.data;

          localStorage.setItem('token', accessToken);
          localStorage.setItem('refreshToken', newRefreshToken);
          setToken(accessToken);

          originalRequest.headers.Authorization = `Bearer ${accessToken}`;
          return axios(originalRequest);
        } catch (err) {
          signOut();
          return Promise.reject(err);
        }
      }
      return Promise.reject(error);
    }
  );

  const signIn = async (email, password) => {
    try {
      const response = await axios.post('http://localhost:8080/public/login', {
        userNameOrEmail: email,
        password: password,
      });

      const { accessToken, refreshToken, username } = response.data;

      localStorage.setItem('token', accessToken);
      localStorage.setItem('refreshToken', refreshToken);
      localStorage.setItem('user', JSON.stringify({ email: username }));

      setUser({ email: username });
      setToken(accessToken);
    } catch (error) {
      console.error('Login failed:', error.response?.data || error.message);
      throw new Error(error.response?.data?.message || error.response?.data || 'Login failed');
    }
  };

  const refreshToken = async () => {
  try {
    const storedRefreshToken = localStorage.getItem('refreshToken');
    const response = await axios.post('http://localhost:8080/public/refresh-token', {
      refreshToken: storedRefreshToken
    });

    const { accessToken, refreshToken: newRefreshToken } = response.data;
    localStorage.setItem('token', accessToken);
    localStorage.setItem('refreshToken', newRefreshToken); // if rotated
    return accessToken;
  } catch (err) {
    console.error("Refresh token failed:", err);
    throw err;
  }
};

  const signOut = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('refreshToken');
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
