import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuthStore } from '../stores/useAuthStore';

export default function Home(){
  const user = useAuthStore(state => state.user);
  const [showWelcome, setShowWelcome] = useState(false);

  useEffect(() => {
    // Show welcome message on every login
    setShowWelcome(true);
  }, []);

  const closeWelcome = () => {
    setShowWelcome(false);
  };

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Welcome Message */}
      {showWelcome && user && (
        <div className="relative bg-gradient-to-r from-green-500 via-blue-500 to-purple-600 rounded-2xl p-6 overflow-hidden shadow-2xl animate-slide-in-right">
          <div className="absolute inset-0 bg-gradient-to-r from-green-600/20 to-purple-600/20 animate-pulse"></div>
          <div className="relative z-10">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="text-4xl animate-bounce">🎓</div>
                <div>
                  <h2 className="text-2xl font-bold text-white">¡Bienvenido de vuelta, {user.full_name || user.username}!</h2>
                  <p className="text-green-100">Tu plataforma de aprendizaje inteligente te espera</p>
                </div>
              </div>
              <button
                onClick={closeWelcome}
                className="text-white/70 hover:text-white text-2xl transition-colors"
              >
                ✕
              </button>
            </div>

            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4">
              <h3 className="text-lg font-semibold text-white mb-3">🚀 ¿Qué es AulaIA?</h3>
              <p className="text-white/90 mb-4 leading-relaxed">
                AulaIA es tu <strong>compañero de estudios inteligente</strong> diseñado para estudiantes autodidactas como tú.
                Esta plataforma te permite ir más allá de lo aprendido en clase, ofreciéndote herramientas avanzadas
                para potenciar tu aprendizaje independiente.
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                <div className="bg-white/20 rounded-lg p-3">
                  <div className="text-2xl mb-2">💬</div>
                  <div className="text-white font-medium">Chat IA Personalizado</div>
                  <div className="text-white/80 text-sm">Resuelve dudas específicas de tu carrera con respuestas adaptadas a tu nivel</div>
                </div>
                <div className="bg-white/20 rounded-lg p-3">
                  <div className="text-2xl mb-2">📚</div>
                  <div className="text-white font-medium">Biblioteca Digital</div>
                  <div className="text-white/80 text-sm">Accede a recursos académicos subidos por tus compañeros y profesores</div>
                </div>
                <div className="bg-white/20 rounded-lg p-3">
                  <div className="text-2xl mb-2">📊</div>
                  <div className="text-white font-medium">Seguimiento de Progreso</div>
                  <div className="text-white/80 text-sm">Visualiza tu rendimiento y recibe recomendaciones personalizadas</div>
                </div>
                <div className="bg-white/20 rounded-lg p-3">
                  <div className="text-2xl mb-2">🤝</div>
                  <div className="text-white font-medium">Comunidad Académica</div>
                  <div className="text-white/80 text-sm">Comparte conocimientos y colabora con otros estudiantes</div>
                </div>
              </div>

              <div className="text-center">
                <p className="text-white/90 italic">
                  "El conocimiento no es un recipiente que se llena, sino un fuego que se enciende" - Platón
                </p>
                <div className="mt-4 flex justify-center gap-3">
                  <Link
                    to="/chat"
                    className="bg-white text-green-600 px-4 py-2 rounded-lg font-semibold shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
                  >
                    🚀 Comenzar a Aprender
                  </Link>
                  <Link
                    to="/resources"
                    className="bg-white/20 text-white px-4 py-2 rounded-lg font-semibold border border-white/30 hover:bg-white/30 transition-all duration-300"
                  >
                    📚 Explorar Recursos
                  </Link>
                </div>
              </div>
            </div>
          </div>
          {/* Floating elements */}
          <div className="absolute top-4 right-4 text-6xl opacity-20 animate-bounce">🌟</div>
          <div className="absolute bottom-4 left-4 text-4xl opacity-20 animate-bounce delay-1000">📖</div>
        </div>
      )}

      {/* Hero Section (only show if welcome is closed or not shown) */}
      {(!showWelcome || !user) && (
        <div className="relative bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 rounded-2xl p-8 overflow-hidden shadow-2xl transform hover:scale-105 transition-all duration-500">
          <div className="absolute inset-0 bg-gradient-to-r from-indigo-600/20 to-purple-600/20 animate-pulse"></div>
          <div className="relative z-10">
            <h1 className="text-4xl font-bold text-white mb-4 animate-slide-up">Bienvenido a AulaIA</h1>
            <p className="text-xl text-indigo-100 mb-6 animate-slide-up delay-200">Tu asistente académico inteligente con IA avanzada</p>
            <div className="flex flex-wrap gap-4 animate-slide-up delay-400">
              <Link
                to="/chat"
                className="bg-white text-indigo-600 px-6 py-3 rounded-lg font-semibold shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 hover:bg-indigo-50"
              >
                🚀 Comenzar Chat IA
              </Link>
              <Link
                to="/resources"
                className="bg-indigo-600 text-white px-6 py-3 rounded-lg font-semibold shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 hover:bg-indigo-700"
              >
                📚 Explorar Recursos
              </Link>
            </div>
          </div>
          {/* Floating elements */}
          <div className="absolute top-4 right-4 text-6xl opacity-20 animate-bounce">🤖</div>
          <div className="absolute bottom-4 left-4 text-4xl opacity-20 animate-bounce delay-1000">✨</div>
        </div>
      )}

      {/* Quick Actions */}
      <section className="animate-slide-up delay-600">
        <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center">
          <span className="mr-2">⚡</span> Funciones Rápidas
        </h2>
        <div className="grid gap-6 mt-3 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
          <div className="group bg-gradient-to-r from-indigo-50 to-purple-50 p-6 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 border border-indigo-100">
            <div className="text-4xl mb-4 group-hover:animate-bounce">💬</div>
            <h3 className="text-lg font-semibold text-gray-800 mb-2">Chat IA</h3>
            <p className="text-gray-600">Interactúa con nuestra IA para resolver dudas académicas</p>
            <Link to="/chat" className="mt-4 inline-block text-indigo-600 font-medium hover:text-indigo-800 transition-colors">
              Acceder →
            </Link>
          </div>
          <div className="group bg-gradient-to-r from-purple-50 to-pink-50 p-6 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 border border-purple-100">
            <div className="text-4xl mb-4 group-hover:animate-bounce delay-200">📚</div>
            <h3 className="text-lg font-semibold text-gray-800 mb-2">Recursos</h3>
            <p className="text-gray-600">Accede a documentos y materiales de estudio</p>
            <Link to="/resources" className="mt-4 inline-block text-purple-600 font-medium hover:text-purple-800 transition-colors">
              Explorar →
            </Link>
          </div>
          <div className="group bg-gradient-to-r from-pink-50 to-indigo-50 p-6 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 border border-pink-100">
            <div className="text-4xl mb-4 group-hover:animate-bounce delay-400">📊</div>
            <h3 className="text-lg font-semibold text-gray-800 mb-2">Estadísticas</h3>
            <p className="text-gray-600">Visualiza tu progreso y rendimiento académico</p>
            <Link to="/stats" className="mt-4 inline-block text-pink-600 font-medium hover:text-pink-800 transition-colors">
              Ver →
            </Link>
          </div>
        </div>
      </section>

      {/* Additional Features */}
      <section className="animate-slide-up delay-800">
        <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center">
          <span className="mr-2">🌟</span> Características Destacadas
        </h2>
        <div className="grid gap-4 md:grid-cols-2">
          <div className="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 border border-gray-100">
            <div className="flex items-center mb-4">
              <div className="text-3xl mr-3">🔍</div>
              <h3 className="text-lg font-semibold text-gray-800">Búsqueda Inteligente</h3>
            </div>
            <p className="text-gray-600">Encuentra información relevante de manera rápida y precisa con nuestra IA.</p>
          </div>
          <div className="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 border border-gray-100">
            <div className="flex items-center mb-4">
              <div className="text-3xl mr-3">🎯</div>
              <h3 className="text-lg font-semibold text-gray-800">Asistencia Personalizada</h3>
            </div>
            <p className="text-gray-600">Recibe ayuda adaptada a tu nivel y necesidades académicas específicas.</p>
          </div>
        </div>
      </section>

      {/* Custom styles for animations */}
      <style jsx>{`
        @keyframes fade-in {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes slide-up {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes slide-in-right {
          from { opacity: 0; transform: translateX(100%); }
          to { opacity: 1; transform: translateX(0); }
        }
        .animate-fade-in {
          animation: fade-in 0.8s ease-out;
        }
        .animate-slide-up {
          animation: slide-up 0.6s ease-out;
        }
        .animate-slide-in-right {
          animation: slide-in-right 0.5s ease-out;
        }
        .delay-200 {
          animation-delay: 0.2s;
        }
        .delay-400 {
          animation-delay: 0.4s;
        }
        .delay-600 {
          animation-delay: 0.6s;
        }
        .delay-800 {
          animation-delay: 0.8s;
        }
        .delay-1000 {
          animation-delay: 1s;
        }
      `}</style>
    </div>
  );
}
