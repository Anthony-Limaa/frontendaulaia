import React, { useState } from 'react';
import { useChatStore } from '../stores/useChatStore';
import FileUploadButton from '../components/chat/FileUploadButton';

export default function Chat(){
  const [query,setQuery] = useState('');
  const messages = useChatStore(state=>state.messages);
  const loading = useChatStore(state=>state.loading);
  const sendQuery = useChatStore(state=>state.sendQuery);
  const tempFile = useChatStore(state=>state.getTempFile());

  const send = async ()=>{
    if(!query) return;
    await sendQuery(query);
    setQuery('');
  };

  return (
    <div>
      <h2 className="text-xl font-semibold">Chat IA</h2>
      
      {/* Área de entrada con botón de archivo */}
      <div className="flex gap-3 mt-3 items-center">
        <FileUploadButton />
        <input
          className="input flex-1"
          value={query}
          onChange={e=>setQuery(e.target.value)}
          placeholder="Escribe tu pregunta..."
          onKeyDown={(e) => {
            if (e.key === 'Enter' && !e.shiftKey) {
              e.preventDefault();
              send();
            }
          }}
        />
        <button className="btn-primary" onClick={send} disabled={loading}>
          {loading ? (
            <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
          ) : 'Enviar'}
        </button>
      </div>

      {/* Indicador de archivo temporal */}
      {tempFile && (
        <div className="mt-2 flex items-center justify-between bg-indigo-50 rounded-lg p-2 text-sm">
          <div className="flex items-center">
            <svg className="w-4 h-4 text-indigo-600 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path>
            </svg>
            <span className="text-indigo-700 truncate max-w-xs">{tempFile.originalName}</span>
          </div>
          <button
            onClick={() => useChatStore.getState().removeTempFile()}
            className="text-indigo-500 hover:text-indigo-700 ml-2"
            title="Eliminar archivo"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path>
            </svg>
          </button>
        </div>
      )}

      {/* Mensajes del chat */}
      <div className="mt-4 space-y-3">
        {messages.map((m,idx)=> (
          <div
            key={idx}
            className={`p-4 rounded-lg ${
              m.role==='user'
                ? 'bg-indigo-50 border border-indigo-100'
                : 'bg-white border border-gray-200 shadow-sm'
            }`}
          >
            <div className="font-medium text-sm mb-1">
              {m.role === 'user' ? 'Tú' : 'Asistente IA'}
            </div>
            <div className="whitespace-pre-wrap">{m.text}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
