/**
 * Coordenadas geográficas estructuradas para el cliente.
 */
export interface CoordenadasClientDto {
  lat: number | null;
  lng: number | null;
}

/**
 * DTO simplificado y sanitizado de una farmacia expuesto al Frontend.
 */
export interface FarmaciaClientDto {
  id: string;
  nombre: string;
  comuna: string;
  localidad: string;
  direccion: string;
  horario: string;
  horaApertura: string;
  horaCierre: string;
  funcionamientoDia: string;
  telefono: string;
  telefonoHref: string | null;
  region: string;
  estadoTurno: 'DE TURNO';
  coordenadas: CoordenadasClientDto;
}

/**
 * Respuesta estructurada del BFF para soportar modo normal y fallback degradado.
 */
export interface FarmaciasResponseClientDto {
  items: FarmaciaClientDto[];
  total: number;
  degraded: boolean;
  source: 'minsal-api' | 'fallback';
  message: string;
  timestamp: string;
}
