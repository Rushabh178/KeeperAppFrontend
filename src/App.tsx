import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import SignIn from './pages/SignIn';
import SignUp from './pages/SignUp';
import Diary from './pages/Diary';
import Profile from './pages/Profile';
import Appointment from './pages/Appointment';
import VerifyOpt from './pages/VerifyOpt';
import ChangePassword from './pages/ChangePassword';
import AboutDoctor from './pages/AboutDoctor';
import ProtectedRoute from './components/ProtectedRoute';
import { AuthProvider, useAuth } from './context/AuthContext';
import axios from 'axios';
import 'bootstrap/dist/css/bootstrap.min.css';
import './App.css';

// Axios Interceptor setup
const AxiosInterceptorSetup: React.FC = ({ children }) => {
  const { refreshAccessToken, signOut } = useAuth();

  useEffect(() => {
    const interceptor = axios.interceptors.response.use(
      (response) => response,
      async (error) => {
        const originalRequest = error.config;
        if (error.response?.status === 401 && !originalRequest._retry) {
          originalRequest._retry = true;
          try {
            const newAccessToken = await refreshAccessToken();
            originalRequest.headers['Authorization'] = `Bearer ${newAccessToken}`;
            return axios(originalRequest);
          } catch (err) {
            signOut();
            return Promise.reject(err);
          }
        }
        return Promise.reject(error);
      }
    );

    return () => {
      axios.interceptors.response.eject(interceptor); // Clean up
    };
  }, [refreshAccessToken, signOut]);

  return <>{children}</>;
};

const AppRoutes: React.FC = () => {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/signin" element={<SignIn />} />
      <Route path="/signup" element={<SignUp />} />
      <Route path="/book" element={<ProtectedRoute><Diary /></ProtectedRoute>} />
      <Route path="/profile" element={<Profile />} />
      <Route path="/book-appointment" element={<Appointment />} />
      <Route path="/forgetPassword" element={<VerifyOpt />} />
      <Route path="/changePassword" element={<ChangePassword />} />
      <Route path="/AboutDoctor" element={<AboutDoctor />} />
    </Routes>
  );
};

const App: React.FC = () => {
  return (
    <AuthProvider>
      <AxiosInterceptorSetup>
        <Router>
          <AppRoutes />
        </Router>
      </AxiosInterceptorSetup>
    </AuthProvider>
  );
};

export default App;
