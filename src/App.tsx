import React, { useEffect, useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import SignIn from './pages/SignIn';
import SignUp from './pages/SignUp';
import Diary from './pages/Diary';
import Profile from './pages/Profile';
import ProtectedRoute from './components/ProtectedRoute';
import { AuthProvider } from './context/AuthContext';
import 'bootstrap/dist/css/bootstrap.min.css';
import './App.css';
import VideoConference from './components/VideoConference';

const App: React.FC = () => {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/signin" element={<SignIn />} />
          <Route path="/signup" element={<SignUp />} />
          <Route path='/video-conference' element={<VideoConference />} />
          <Route path="/book" element={<ProtectedRoute><Diary /></ProtectedRoute>} />
          <Route path='/profile' element = {<Profile/>}/>
        </Routes>
      </Router>
    </AuthProvider>
  );
};

export default App;
