# Backend Express - Proyecto Base

Proyecto Back-End profesional con Express, variables de entorno, logging y manejo de errores.

## Requisitos
- Node.js v18+
- npm v8+

## Instalacion
```bash
git clone <url-del-repo>
cd backend-express
npm install
```

## Variables de entorno
Copia `.env.example` a `.env`:
```bash
cp .env.example .env
```
| Variable | Descripcion | Default |
|----------|-------------|---------|
| PORT | Puerto del servidor | 3000 |
| NODE_ENV | Ambiente | development |

## Ejecucion
```bash
# Desarrollo (con nodemon)
npm run dev

# Produccion
npm start
```

## Endpoints
| Metodo | Ruta | Descripcion |
|--------|------|-------------|
| GET | / | Verifica que el servidor corre |
| GET | /health | Estado del servidor (uptime, timestamp) |

## Probar con curl
```bash
curl http://localhost:3000/
curl http://localhost:3000/health
curl http://localhost:3000/ruta-que-no-existe
```