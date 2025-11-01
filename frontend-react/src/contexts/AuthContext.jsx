import React, { createContext, useContext, useState, useEffect } from 'react';
import { authService } from '../services/auth';
import { api } from '../services/api';

const AuthContext = createContext();

export function AuthProvider({ children }){
  const [user,setUser] = useState(null);
  const [loading,setLoading] = useState(true);

  useEffect(()=>{
    const token = localStorage.getItem('token');
    if(token){
      // try load profile
      authService.getProfile().then(data=>{
        setUser(data.user || data);
      }).catch(()=>{
        localStorage.removeItem('token');
        setUser(null);
      }).finally(()=>setLoading(false));
    } else {
      setLoading(false);
    }
  },[]);

  const login = async (email,password)=>{
    const data = await authService.login(email,password);
    if(data.token){
      localStorage.setItem('token', data.token);
    }
    // load profile
    const profile = await authService.getProfile();
    setUser(profile.user || profile);
  };

  const logout = ()=>{
    localStorage.removeItem('token');
    setUser(null);
    // optional: api.post('/auth/logout')
  };

  return (
    <AuthContext.Provider value={{user,loading,login,logout}}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth(){
  return useContext(AuthContext);
}
