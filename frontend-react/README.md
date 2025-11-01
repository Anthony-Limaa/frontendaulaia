# AulaIA - Frontend React (scaffold)

Este directorio contiene un scaffold React mínimo para migrar el frontend.

Pasos para ejecutar:

```powershell
cd C:\Users\tonyl\Desktop\AulaIA\frontend-react
npm install
npm run dev
```

El proyecto usa `VITE_API_BASE_URL` para apuntar al backend si lo necesitas. Puedes crear un `.env` con:

VITE_API_BASE_URL=http://localhost:3001

Siguientes pasos recomendados (por mí):
- Instalar `@vitejs/plugin-react` (si no está instalado automáticamente): `npm i -D @vitejs/plugin-react`
- Agregar más páginas: Chat, Resources, Stats.
- Migrar servicios y stores adicionales.

Notas:

- El dev server está configurado para ejecutarse en el puerto 5174 por defecto.

- Si quieres apuntar explícitamente al backend ejecutándose en `http://localhost:3001`, crea un archivo `.env` con:

```env
VITE_API_BASE_URL=http://localhost:3001
```

Cambios relacionados a ESM:

- He añadido `type: "module"` a `package.json` y la configuración de Vite ahora está en `vite.config.mjs` para soportar plugins ESM-only como `@vitejs/plugin-react`.

State management:

- Este scaffold usa `zustand` para el estado local (stores de auth, chat, recursos y stats). Ejecuta `npm install` para que se instale junto con las demás dependencias.

Tailwind CSS:

- Este proyecto usa Tailwind. Las dependencias dev (`tailwindcss`, `postcss`, `autoprefixer`, `@tailwindcss/forms`) fueron añadidas al `package.json`.
- Después de clonar/actualizar, ejecuta:

```powershell
cd C:\Users\tonyl\Desktop\AulaIA\frontend-react
npm install
npm run dev
```

Si tu npm produce conflictos ERESOLVE con peerDependencies, ejecuta en su lugar:

```powershell
npm install --legacy-peer-deps
```

Tailwind ya está configurado con `tailwind.config.cjs` y `postcss.config.cjs`. Si quieres compilar para producción, ejecuta `npm run build`.
