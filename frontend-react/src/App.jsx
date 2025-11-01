import React from 'react';
import { Routes, Route, Link } from 'react-router-dom';
import Home from './pages/Home';
import Login from './pages/Login';
import Chat from './pages/Chat';
import Stats from './pages/Stats';
import Profile from './pages/Profile';
import AdminUsers from './pages/AdminUsers';
import { useAuthStore } from './stores/useAuthStore'
import MainLayout from './components/layout/MainLayout';
import ProtectedRoute from './components/ProtectedRoute';

export default function App(){
  const user = useAuthStore(state=>state.user)
  const loading = useAuthStore(state=>state.loading)

  if(loading) return <div className="flex justify-center items-center h-screen">Cargando...</div>

  return (
    <div>
      {user && (
        <header className="bg-white border-b">
          <div className="container flex items-center justify-between py-4">
            <div className="flex items-center gap-4">
              <Link to="/" className="text-indigo-600 font-bold">AulaIA</Link>
              <nav className="flex gap-4 text-slate-600">
                <Link to="/chat" className="hover:text-slate-800">Chat</Link>
                <Link to="/stats" className="hover:text-slate-800">Estadísticas</Link>
              </nav>
            </div>
            <div>
              <span className="text-slate-700">Hola, {user.full_name || user.username}</span>
            </div>
          </div>
        </header>
      )}

      <main className="w-full">
        <Routes>
          <Route path="/" element={<ProtectedRoute><MainLayout><Home/></MainLayout></ProtectedRoute>} />
          <Route path="/login" element={<Login/>} />
          <Route path="/chat" element={<ProtectedRoute><MainLayout><Chat/></MainLayout></ProtectedRoute>} />
          <Route path="/stats" element={<ProtectedRoute><MainLayout><Stats/></MainLayout></ProtectedRoute>} />
          <Route path="/profile" element={<ProtectedRoute><MainLayout><Profile/></MainLayout></ProtectedRoute>} />
          <Route path="/admin/users" element={<ProtectedRoute><MainLayout><AdminUsers/></MainLayout></ProtectedRoute>} />
        </Routes>
      </main>
    </div>
  );
}
