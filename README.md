# TurnoBanco Backend
Backend mínimo desarrollado con Node.js y Express para simular la gestión de turnos bancarios.

## Cómo instalar
npm install

## Cómo ejecutar
node server.js

## Rutas disponibles
- GET /api/servicios
- GET /api/servicios/:id
- POST /api/turnos

## Validaciones
- Si faltan campos requeridos, responde 400.
- Si el servicio no existe, responde 404.
