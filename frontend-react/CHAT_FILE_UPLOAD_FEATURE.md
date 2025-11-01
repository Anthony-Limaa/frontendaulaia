# Feature: Carga de Archivos Temporales en el Chat

Esta característica permite a los estudiantes subir archivos directamente desde el chat para ser analizados por la IA.

## Componentes del Sistema

### 1. Backend
- **Servicio de Archivos Temporales** (`temp-file-service.js`): Maneja la subida, almacenamiento temporal y eliminación de archivos
- **Extractor de Texto** (`file-extractor-service.js`): Extrae texto de diferentes tipos de archivos (PDF, DOCX, TXT, HTML, CSV)
- **Controlador de Chat Files** (`chat-file-controller.js`): Gestiona las rutas de la API para subir y procesar archivos
- **Rutas de API** (`chat-files.js`): Define endpoints REST para la funcionalidad

### 2. Frontend
- **Componente FileUploadButton** (`FileUploadButton.jsx`): Botón UI para seleccionar y mostrar archivos
- **Servicio de Chat** (`chat.js`): Métodos para comunicarse con la API de archivos temporales
- **Store de Chat** (`useChatStore.js`): Estado global para manejar archivos temporales y mensajes

## Flujo de Trabajo

1. **Subida de Archivo**:
   - Usuario hace clic en el ícono de clip (📎) en el chat
   - Selecciona un archivo compatible (PDF, DOCX, TXT, HTML, CSV)
   - El archivo se sube al servidor y se almacena temporalmente
   - El texto del archivo se extrae y se guarda en la sesión del usuario

2. **Visualización**:
   - El nombre del archivo aparece debajo del campo de entrada
   - El usuario puede eliminar el archivo haciendo clic en la "X"

3. **Procesamiento de Consultas**:
   - Cuando el usuario hace una pregunta, el sistema incluye el contenido del archivo como contexto
   - La IA puede referenciar directamente el contenido del archivo en sus respuestas

4. **Eliminación**:
   - El archivo se elimina automáticamente después de 30 minutos
   - El usuario puede eliminar manualmente el archivo haciendo clic en la "X"

## Tipos de Archivos Soportados

- **PDF** (.pdf): Extracción de texto completo
- **DOCX** (.docx): Extracción de texto de documentos Word
- **TXT** (.txt): Texto plano
- **HTML** (.html, .htm): Extracción de texto de páginas web
- **CSV** (.csv): Datos estructurados en formato de valores separados por comas

## Limitaciones

- **Tamaño Máximo**: 10MB por archivo
- **Duración**: Archivos temporales se eliminan después de 30 minutos
- **Cantidad**: Solo un archivo temporal activo por sesión de usuario

## Seguridad

- Todos los archivos se validan por tipo y tamaño antes de procesarse
- El contenido de los archivos se almacena temporalmente y se elimina automáticamente
- Solo usuarios autenticados pueden subir archivos
- Los archivos se procesan en el servidor y nunca se almacenan permanentemente

## Ventajas

1. **Fácil de Usar**: Subida directa desde el chat sin necesidad de navegar a otras páginas
2. **Contextualización**: La IA puede referenciar directamente el contenido del archivo
3. **Privacidad**: Control total sobre cuándo y qué archivos se comparten
4. **Flexibilidad**: Soporte para múltiples formatos de archivo comunes
5. **Temporal**: No hay residuos permanentes de archivos innecesarios

## Integración con IA

Cuando un archivo está adjunto:
1. El contenido se extrae y se usa como contexto adicional
2. Las consultas del usuario se procesan con referencia al contenido del archivo
3. Las respuestas pueden incluir citas específicas del documento
4. La IA puede resumir, analizar o responder preguntas sobre el contenido

## Mejoras Futuras

- Soporte para imágenes con OCR
- Vista previa de documentos
- Historial de archivos recientes
- Arrastrar y soltar archivos
- Progreso de subida visual