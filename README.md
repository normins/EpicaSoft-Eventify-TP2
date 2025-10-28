# Eventify Atlas (CRUD en vistas + API JWT)

## Pasos
1) `npm install`
2) `cp .env.example .env` y completa `MONGODB_URI` con tu cadena de Atlas (password URL-encoded)
3) `npm run dev`
- Panel con vistas: http://localhost:3000/admin
- API JWT: http://localhost:3000/api

## CRUD visual
- /admin/eventos
- /admin/invitados
- /admin/proveedores

## Migración desde JSON (opcional)
Coloca archivos en `bd/` y ejecuta `npm run migrate`.
