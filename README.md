# CapacitaPro — Sistema de Gestión de Cursos de Capacitación

React + TypeScript + React Router + Axios + JWT. API propia (Express) en `server/` y `api/`.

## Ejecutar
```bash
npm install
npm run dev        # API en :4000 y frontend en :5173
npm run build      # compilación de producción
```

## Cuentas de prueba
| Rol | Correo | Contraseña |
|---|---|---|
| Administrador | admin@capacitapro.com | Admin123 |
| Invitado | invitado@capacitapro.com | Invitado123 |

## Despliegue en Vercel
1. Subir el proyecto a GitHub.
2. En Vercel: *Add New Project* → importar el repo (preset Vite, sin cambiar nada).
3. (Opcional) Variable de entorno `JWT_SECRET` con un valor propio.

`vercel.json` reenvía `/api/*` a la función `api/index.js` y el resto a la SPA.
Nota: en Vercel los datos se guardan en memoria/tmp, por lo que pueden reiniciarse tras inactividad.
