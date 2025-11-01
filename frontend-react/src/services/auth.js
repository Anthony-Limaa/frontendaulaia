import { api } from './api';

export const authService = {
  async login(email,password){
    const res = await api.post('/auth/login',{ email, password });
    return res.data;
  },
  async logout(){
    const refreshToken = localStorage.getItem('refreshToken');
    const res = await api.post('/auth/logout', { refreshToken });
    return res.data;
  },
  async getProfile(){
    const res = await api.get('/auth/me');
    return res.data;
  }
};

export default authService;
