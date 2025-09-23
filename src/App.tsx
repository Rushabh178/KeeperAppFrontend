import React, { useEffect, useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import SignIn from './pages/SignIn';
import SignUp from './pages/SignUp';
import Diary from './pages/Diary';
import Profile from './pages/Profile';
import VideoConferencing from './pages/VideoConferencing';
import ProtectedRoute from './components/ProtectedRoute';
import { AuthProvider } from './context/AuthContext';
<<<<<<< HEAD
import { SocketProvider } from './context/SocketProvider';
import axios from 'axios';
import 'bootstrap/dist/css/bootstrap.min.css';
import './App.css';
import Room  from './pages/Room';
import Appointment from './pages/Appointment';
=======
import 'bootstrap/dist/css/bootstrap.min.css';
import './App.css';
import VideoConference from './components/VideoConference';
>>>>>>> 50c071c825e699e6dfdfcf4432367489fb2f735c

const App: React.FC = () => {
  return (

    <AuthProvider>
      <Router>
<<<<<<< HEAD
        <SocketProvider>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/signin" element={<SignIn />} />
            <Route path="/signup" element={<SignUp />} />
            <Route path='/videoConf' element={<VideoConferencing />} />
            <Route path="/book" element={<ProtectedRoute><Diary /></ProtectedRoute>} />
            <Route path='/room/:roomId' element = {<Room/>} />
            <Route path='/profile' element={<Profile />} />
            <Route path='/book-appointment' element={<Appointment/>}></Route>
          </Routes>
        </SocketProvider>
=======
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/signin" element={<SignIn />} />
          <Route path="/signup" element={<SignUp />} />
          <Route path='/video-conference' element={<VideoConference />} />
          <Route path="/book" element={<ProtectedRoute><Diary /></ProtectedRoute>} />
          <Route path='/profile' element = {<Profile/>}/>
        </Routes>
>>>>>>> 50c071c825e699e6dfdfcf4432367489fb2f735c
      </Router>
    </AuthProvider>
  );
};

export default App;
