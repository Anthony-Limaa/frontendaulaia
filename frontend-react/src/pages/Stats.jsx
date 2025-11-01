import React, { useEffect, useState } from 'react';
import { useStatsStore } from '../stores/useStatsStore';
import { useAuthStore } from '../stores/useAuthStore';

export default function Stats(){
  const stats = useStatsStore(state=>state.stats)
  const loadGeneral = useStatsStore(state=>state.loadGeneral)
  const loading = useStatsStore(state=>state.loading)
  const sessionStartTime = useAuthStore(state=>state.sessionStartTime)
  const [sessionTime, setSessionTime] = useState(0)

  useEffect(()=>{ loadGeneral() },[])

  useEffect(() => {
    if (sessionStartTime) {
      const start = new Date(sessionStartTime).getTime()
      const interval = setInterval(() => {
        const now = new Date().getTime()
        const diff = Math.floor((now - start) / 1000)
        setSessionTime(diff)
      }, 1000)

      return () => clearInterval(interval)
    }
  }, [sessionStartTime])

  const formatTime = (seconds) => {
    const hours = Math.floor(seconds / 3600)
    const minutes = Math.floor((seconds % 3600) / 60)
    const secs = seconds % 60
    return `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`
  }

  if(loading || !stats) return <div>Cargando estadísticas...</div>

  return (
    <div className="space-y-6">
      <h2 className="text-3xl font-bold text-gray-800 mb-8">Estadísticas</h2>

      {/* Session Timer */}
      <div className="bg-gradient-to-r from-indigo-500 to-purple-600 rounded-2xl p-6 text-white shadow-lg">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-xl font-semibold mb-2">⏱️ Tiempo de Sesión Actual</h3>
            <p className="text-indigo-100">Tiempo que has estado conectado en esta sesión</p>
          </div>
          <div className="text-right">
            <div className="text-4xl font-bold font-mono animate-pulse">
              {formatTime(sessionTime)}
            </div>
            <p className="text-sm text-indigo-100">HH:MM:SS</p>
          </div>
        </div>
        <div className="mt-4 bg-white/20 rounded-full h-2 overflow-hidden">
          <div
            className="bg-white h-full rounded-full transition-all duration-1000 ease-out"
            style={{ width: `${Math.min((sessionTime / 3600) * 100, 100)}%` }}
          ></div>
        </div>
      </div>

      {/* General Stats */}
      <div className="bg-white p-6 rounded-xl shadow-lg">
        <h3 className="text-xl font-semibold text-gray-800 mb-4">📊 Estadísticas Generales</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          <div className="bg-gradient-to-r from-blue-50 to-indigo-50 p-4 rounded-lg border border-blue-200">
            <div className="text-2xl font-bold text-blue-600">{stats.totalResources || 0}</div>
            <div className="text-sm text-gray-600">Recursos Disponibles</div>
          </div>
          <div className="bg-gradient-to-r from-green-50 to-emerald-50 p-4 rounded-lg border border-green-200">
            <div className="text-2xl font-bold text-green-600">{stats.totalQuestions || 0}</div>
            <div className="text-sm text-gray-600">Consultas Respondidas</div>
          </div>
          <div className="bg-gradient-to-r from-purple-50 to-pink-50 p-4 rounded-lg border border-purple-200">
            <div className="text-2xl font-bold text-purple-600">{stats.totalContributors || 0}</div>
            <div className="text-sm text-gray-600">Contribuidores</div>
          </div>
        </div>

        {stats.topTopics && stats.topTopics.length > 0 && (
          <div className="mt-6">
            <h4 className="text-lg font-semibold text-gray-800 mb-3">🔥 Temas Más Consultados</h4>
            <div className="space-y-2">
              {stats.topTopics.slice(0, 5).map((topic, index) => (
                <div key={index} className="flex items-center justify-between bg-gray-50 p-3 rounded-lg">
                  <span className="font-medium text-gray-800">{topic.name}</span>
                  <div className="flex items-center gap-2">
                    <div className="bg-indigo-100 text-indigo-800 px-2 py-1 rounded text-sm font-medium">
                      #{topic.rank}
                    </div>
                    <div className="text-gray-600 text-sm">{topic.count} consultas</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {stats.aiInterpretation && (
          <div className="mt-6 p-4 bg-indigo-50 rounded-lg border border-indigo-200">
            <h4 className="text-lg font-semibold text-indigo-800 mb-2">🤖 Análisis IA</h4>
            <p className="text-indigo-700">{stats.aiInterpretation}</p>
          </div>
        )}
      </div>

      {/* Raw Data (for debugging) */}
      <details className="bg-gray-100 p-4 rounded-lg">
        <summary className="cursor-pointer font-semibold text-gray-800">Datos Crudos (Debug)</summary>
        <pre className="mt-2 text-sm overflow-auto" style={{background:'#f8f9fa',padding:12,borderRadius:8}}>
          {JSON.stringify(stats,null,2)}
        </pre>
      </details>
    </div>
  );
}
