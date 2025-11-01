import create from 'zustand'
import { api } from '../services/api'

export const useStatsStore = create((set)=>({
  stats: null,
  loading: false,
  loadGeneral: async ()=>{
    set({ loading:true })
    try{
      const res = await api.get('/stats')
      set({ stats: res.data })
    }catch(e){
      console.error(e)
    }finally{ set({ loading:false }) }
  }
}))
