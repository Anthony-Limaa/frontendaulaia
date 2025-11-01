import React from 'react'
import { Navigate } from 'react-router-dom'
import { useAuthStore } from '../stores/useAuthStore'

export default function ProtectedRoute({ children }){
  const user = useAuthStore(state=>state.user)
  const loading = useAuthStore(state=>state.loading)

  if(loading) return <div>Cargando...</div>
  if(!user) return <Navigate to="/login" replace />
  return children
}
