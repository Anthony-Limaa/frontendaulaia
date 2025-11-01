import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuthStore } from '../../stores/useAuthStore';

export default function Sidebar(){
  const user = useAuthStore(state=>state.user);
  const logout = useAuthStore(state=>state.logout);
  const [loggingOut, setLoggingOut] = useState(false);

  const handleLogout = async ()=>{
    setLoggingOut(true);
    try {
      await logout();
    } catch (error) {
      console.error('Error during logout:', error);
    } finally {
      setLoggingOut(false);
    }
  };

  return (
    <div className="animate-slide-in-left bg-slate-100 text-gray-800 min-h-screen">
      <div className="flex items-center gap-3 mb-6 p-4 rounded-lg bg-gradient-to-r from-indigo-500 to-purple-600 animate-fade-in">
        <img src="/logo.svg" alt="logo" width={36} className="animate-spin-slow" />
        <div className="font-bold text-lg text-white">AulaIA</div>
      </div>

      <nav className="flex flex-col gap-1 px-4">
        <Link to="/" className="group flex items-center gap-3 p-3 rounded-lg hover:bg-indigo-100 hover:text-indigo-800 transition-all duration-300 transform hover:translate-x-2">
          <span className="text-xl group-hover:animate-bounce">🏠</span>
          Inicio
        </Link>
        <Link to="/chat" className="group flex items-center gap-3 p-3 rounded-lg hover:bg-indigo-100 hover:text-indigo-800 transition-all duration-300 transform hover:translate-x-2">
          <span className="text-xl group-hover:animate-bounce delay-100">💬</span>
          Chat
        </Link>
        <Link to="/stats" className="group flex items-center gap-3 p-3 rounded-lg hover:bg-indigo-100 hover:text-indigo-800 transition-all duration-300 transform hover:translate-x-2">
          <span className="text-xl group-hover:animate-bounce delay-300">📊</span>
          Estadísticas
        </Link>
        <Link to="/profile" className="group flex items-center gap-3 p-3 rounded-lg hover:bg-indigo-100 hover:text-indigo-800 transition-all duration-300 transform hover:translate-x-2">
          <span className="text-xl group-hover:animate-bounce delay-500">👤</span>
          Perfil
        </Link>
        {user?.role === 'admin' && (
          <Link to="/admin/users" className="group flex items-center gap-3 p-3 rounded-lg hover:bg-red-100 hover:text-red-800 transition-all duration-300 transform hover:translate-x-2">
            <span className="text-xl group-hover:animate-bounce delay-600">⚙️</span>
            Gestión de Usuarios
          </Link>
        )}
      </nav>

      <div className="mt-6 p-4 mx-4 rounded-lg bg-gradient-to-r from-purple-500 to-pink-500 animate-fade-in delay-600">
        {user ? (
          <div>
            <div className="text-white/80 mb-2">Conectado como</div>
            <div className="font-medium text-white mb-3">{user.full_name || user.username}</div>
            <button
              onClick={handleLogout}
              disabled={loggingOut}
              className="w-full text-left text-red-100 hover:text-white disabled:opacity-50 transition-colors duration-300 p-2 rounded hover:bg-red-500/20"
            >
              {loggingOut ? (
                <span className="flex items-center gap-2">
                  <svg className="animate-spin h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Saliendo...
                </span>
              ) : (
                '🚪 Cerrar sesión'
              )}
            </button>
          </div>
        ) : (
          <Link to="/login" className="text-indigo-100 hover:text-white transition-colors duration-300">
            🔑 Iniciar sesión
          </Link>
        )}
      </div>

      {/* Custom styles for animations */}
      <style jsx>{`
        @keyframes slide-in-left {
          from { transform: translateX(-100%); opacity: 0; }
          to { transform: translateX(0); opacity: 1; }
        }
        @keyframes fade-in {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes spin-slow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        .animate-slide-in-left {
          animation: slide-in-left 0.5s ease-out;
        }
        .animate-fade-in {
          animation: fade-in 0.5s ease-out;
        }
        .animate-spin-slow {
          animation: spin-slow 10s linear infinite;
        }
        .delay-100 {
          animation-delay: 0.1s;
        }
        .delay-200 {
          animation-delay: 0.2s;
        }
        .delay-300 {
          animation-delay: 0.3s;
        }
        .delay-400 {
          animation-delay: 0.4s;
        }
        .delay-500 {
          animation-delay: 0.5s;
        }
        .delay-600 {
          animation-delay: 0.6s;
        }
      `}</style>
    </div>
  );
}
