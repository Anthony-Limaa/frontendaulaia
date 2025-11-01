import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import Login from './pages/Login';
import Chat from './pages/Chat';
import Stats from './pages/Stats';
import Profile from './pages/Profile';

export default function AppRoutes(){
  return (
    <Routes>
      <Route path="/" element={<Home/>} />
      <Route path="/login" element={<Login/>} />
      <Route path="/chat" element={<Chat/>} />
      <Route path="/stats" element={<Stats/>} />
      <Route path="/profile" element={<Profile/>} />
    </Routes>
  );
}
