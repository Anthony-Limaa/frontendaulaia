import create from 'zustand'
import { chatService } from '../services/chat'

export const useChatStore = create((set, get) => ({
  messages: [],
  loading: false,
  tempFile: null,
  
  sendQuery: async (query) => {
    set({ loading: true })
    try {
      const res = await chatService.sendQuery({ query })
      // Backend returns { success: true, response: '...', sources: [...] }
      const assistantText = (res && res.response) ? res.response : (res && res.error) ? `Error: ${res.error}` : 'Respuesta vacía'
      set(state => ({
        messages: [...state.messages, { role: 'user', text: query }, { role: 'assistant', text: assistantText }]
      }))
    } catch (e) {
      const message = e.response?.data?.error || e.message || 'Error al procesar la consulta.'
      set(state => ({
        messages: [...state.messages, { role: 'assistant', text: `Error al procesar la consulta: ${message}` }]
      }))
    } finally {
      set({ loading: false })
    }
  },

  uploadTempFile: async (formData) => {
    set({ loading: true })
    try {
      const res = await chatService.uploadTempFile(formData)
      if (res.success) {
        set({ tempFile: res.file })
        return res
      } else {
        throw new Error(res.error || 'Error desconocido al subir archivo')
      }
    } catch (e) {
      const message = e.response?.data?.error || e.message || 'Error al subir el archivo.'
      throw new Error(message)
    } finally {
      set({ loading: false })
    }
  },

  removeTempFile: async () => {
    set({ loading: true })
    try {
      await chatService.removeTempFile()
      set({ tempFile: null })
    } catch (e) {
      const message = e.response?.data?.error || e.message || 'Error al eliminar el archivo.'
      throw new Error(message)
    } finally {
      set({ loading: false })
    }
  },

  getTempFile: () => get().tempFile
}))
