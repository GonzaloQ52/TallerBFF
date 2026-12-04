# TallerFrontEndBFF (NestJS BFF)

Repositorio de la capa Backend for Frontend (NestJS + TypeScript + Axios) para el consumo desacoplado de la API de Farmacias de Turno de MINSAL.

## Integrante

- **Gonzalo Ignacio Quiroga Delgado** — Rol USM: `202429802-k` — Correo: `gquiroga@usm.cl`

## Ejecución del BFF

```bash
cd bff-service
npm install
npm run start:dev
```

Endpoint principal: `GET http://localhost:3000/api/farmacias` (opcional: `?region=5&comuna=Viña`).

## Ejecución del Frontend asociado

En el directorio `TallerFrontEnd`:

```bash
npm install
npm run dev
```

Revisa también [bff-service/README.md](./bff-service/README.md) para más detalles técnicos y comandos de prueba.
