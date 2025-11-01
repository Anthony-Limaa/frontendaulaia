import create from 'zustand'
import { authService } from '../services/auth'

export const useAuthStore = create((set)=>({
  user: null,
  loading: true,
  token: typeof window !== 'undefined' ? localStorage.getItem('token') : null,
  refreshToken: typeof window !== 'undefined' ? localStorage.getItem('refreshToken') : null,
  sessionStartTime: typeof window !== 'undefined' ? localStorage.getItem('sessionStartTime') : null,
  initialize: async ()=>{
    const token = localStorage.getItem('token')
    if(token){
      try{
        const profile = await authService.getProfile()
        const startTime = localStorage.getItem('sessionStartTime') || new Date().toISOString()
        set({ user: profile.user || profile, loading:false, token, sessionStartTime: startTime })
      }catch(e){
        localStorage.removeItem('token')
        localStorage.removeItem('refreshToken')
        localStorage.removeItem('sessionStartTime')
        set({ user:null, loading:false, token:null, refreshToken: null, sessionStartTime: null })
      }
    } else {
      set({ loading:false })
    }
  },
  login: async (email,password)=>{
    const data = await authService.login(email,password)
    if(data.token){
      const startTime = new Date().toISOString()
      localStorage.setItem('token', data.token)
      localStorage.setItem('refreshToken', data.refreshToken)
      localStorage.setItem('sessionStartTime', startTime)
      const profile = await authService.getProfile()
      set({ user: profile.user || profile, token: data.token, refreshToken: data.refreshToken, sessionStartTime: startTime })
    }
  },
  logout: async ()=>{
    try{
      await authService.logout()
    }catch(e){
      console.error('Logout error:', e)
    }
    localStorage.removeItem('token')
    localStorage.removeItem('refreshToken')
    localStorage.removeItem('sessionStartTime')
    set({ user:null, token:null, refreshToken: null, sessionStartTime: null })
  }
}))
