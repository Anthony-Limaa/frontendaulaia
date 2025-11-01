import { api } from './api';

export const chatService = {
  async sendQuery(payload){
    // Backend expects POST /api/chat
    const res = await api.post('/chat', payload);
    return res.data;
  },

  async uploadTempFile(formData){
    // Backend expects POST /api/chat/files/upload
    const res = await api.post('/chat/files/upload', formData, {
      headers: {
        'Content-Type': 'multipart/form-data'
      }
    });
    return res.data;
  },

  async getCurrentTempFile(){
    // Backend expects GET /api/chat/files/current
    const res = await api.get('/chat/files/current');
    return res.data;
  },

  async removeTempFile(){
    // Backend expects DELETE /api/chat/files/current
    const res = await api.delete('/chat/files/current');
    return res.data;
  },

  async sendQueryWithFile(payload){
    // Backend expects POST /api/chat/files/query-with-file
    const res = await api.post('/chat/files/query-with-file', payload);
    return res.data;
  }
};

export default chatService;
