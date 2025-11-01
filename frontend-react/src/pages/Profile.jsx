import React, { useEffect, useState } from 'react';
import { useAuthStore } from '../stores/useAuthStore'

export default function Profile(){
  const user = useAuthStore(state=>state.user)

  if(!user) return <div>No autenticado</div>;

  return (
    <div>
      <h2>Perfil</h2>
      <p><strong>Nombre:</strong> {user.full_name || user.name}</p>
      <p><strong>Email:</strong> {user.email}</p>
    </div>
  );
}
