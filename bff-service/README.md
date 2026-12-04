# BFF Service — Farmacias de Turno (NestJS + Axios)

Capa **Backend for Frontend (BFF)** desarrollada con NestJS y TypeScript que orquesta, transforma y protege el consumo de la API pública de Farmacias de Turno de Chile (MINSAL / MIDAS).

## Integrante

- **Gonzalo Ignacio Quiroga Delgado** — Rol USM: `202429802-k` — Correo: `gquiroga@usm.cl`

---

## Características Implementadas

- **Endpoint REST:** `GET /api/farmacias` (soporta query params opcionales `region` y `comuna`).
- **DTOs diferenciados:**
  - `FarmaciaApiDto` (`src/modules/farmacias/dto/farmacia-api.dto.ts`): tipado de la respuesta cruda de MINSAL.
  - `FarmaciaClientDto` y `FarmaciasResponseClientDto` (`src/modules/farmacias/dto/farmacia-client.dto.ts`): modelo limpio y estructurado para el frontend.
- **Mapper puro (`src/modules/farmacias/mapper/farmacias.mapper.ts`):** normaliza textos a capitalización limpia, formatea horarios, genera enlaces `tel:` y estructura coordenadas geográficas.
- **Resiliencia y Fallback:** ante caídas, respuestas inválidas, errores `5xx` o *timeouts* de MINSAL (`8000 ms`), el servicio captura la excepción y entrega una respuesta degradada controlada (`degraded: true`, `source: 'fallback'`, `items: []`) sin colapsar.

---

## Instrucciones de Ejecución

### 1. BFF (NestJS)

```bash
cd bff-service
npm install
npm run start:dev
```

El servicio escuchará en `http://localhost:3000` (endpoint: `http://localhost:3000/api/farmacias`).

Para ejecutar los tests y build:

```bash
npm test
npm run lint
npm run build
```

### 2. Frontend (React 19 + Vite + MUI)

Desde la carpeta del proyecto frontend (`TallerFrontEnd`):

```bash
npm install
npm run dev
```

El frontend escuchará en `http://localhost:3002` y consumirá el BFF en `http://localhost:3000` (configurable mediante `VITE_BFF_URL`).
