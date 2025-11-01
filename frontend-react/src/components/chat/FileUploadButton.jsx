import React, { useRef, useState } from 'react';
import { useChatStore } from '../../stores/useChatStore';

export default function FileUploadButton() {
  const fileInputRef = useRef(null);
  const [isUploading, setIsUploading] = useState(false);
  const tempFile = useChatStore(state => state.getTempFile());
  const uploadTempFile = useChatStore(state => state.uploadTempFile);
  const removeTempFile = useChatStore(state => state.removeTempFile);

  const handleFileChange = async (event) => {
    const file = event.target.files[0];
    if (!file) return;

    // Validar tipo de archivo
    const allowedTypes = [
      'application/pdf',
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
      'text/plain',
      'text/html',
      'text/csv'
    ];

    if (!allowedTypes.includes(file.type)) {
      alert('Tipo de archivo no permitido. Solo se permiten: PDF, DOCX, TXT, HTML, CSV');
      return;
    }

    // Validar tamaño (10MB máximo)
    if (file.size > 10 * 1024 * 1024) {
      alert('El archivo es demasiado grande. Máximo permitido: 10MB');
      return;
    }

    // Subir archivo
    setIsUploading(true);
    try {
      const formData = new FormData();
      formData.append('file', file);

      await uploadTempFile(formData);
    } catch (error) {
      console.error('Error subiendo archivo:', error);
      alert('Error al subir el archivo: ' + (error.message || 'Error desconocido'));
    } finally {
      setIsUploading(false);
    }
  };

  const triggerFileInput = () => {
    fileInputRef.current.click();
  };

  const handleRemoveFile = async () => {
    try {
      await removeTempFile();
    } catch (error) {
      console.error('Error eliminando archivo:', error);
      alert('Error al eliminar el archivo');
    }
  };

  return (
    <div className="relative">
      <input
        type="file"
        ref={fileInputRef}
        onChange={handleFileChange}
        accept=".pdf,.docx,.txt,.html,.htm,.csv"
        className="hidden"
        disabled={isUploading}
      />
      
      {!tempFile ? (
        <button
          onClick={triggerFileInput}
          disabled={isUploading}
          className={`p-2 rounded-full ${
            isUploading
              ? 'bg-gray-300 cursor-not-allowed'
              : 'bg-indigo-100 hover:bg-indigo-200 text-indigo-600'
          } transition-colors`}
          title="Adjuntar archivo para análisis"
        >
          {isUploading ? (
            <div className="w-5 h-5 border-2 border-indigo-600 border-t-transparent rounded-full animate-spin"></div>
          ) : (
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15.172 7l-6.586 6.586a2 2 0 102.828 2.828l6.414-6.586a4 4 0 00-5.656-5.656l-6.415 6.585a6 6 0 108.486 8.486L20.5 13" />
            </svg>
          )}
        </button>
      ) : (
        <div className="flex items-center bg-indigo-50 rounded-full px-3 py-1">
          <span className="text-xs text-indigo-700 truncate max-w-[120px]">
            {tempFile.originalName}
          </span>
          <button
            onClick={handleRemoveFile}
            className="ml-2 text-indigo-500 hover:text-indigo-700"
            title="Eliminar archivo"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
      )}
    </div>
  );
}