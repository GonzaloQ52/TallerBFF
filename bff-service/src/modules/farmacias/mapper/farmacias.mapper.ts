import { FarmaciaApiDto } from '../dto/farmacia-api.dto.js';
import { FarmaciaClientDto } from '../dto/farmacia-client.dto.js';

const LOWERCASE_WORDS = new Set(['de', 'del', 'la', 'las', 'el', 'los', 'y', 'en']);

/**
 * Normaliza cadenas en mayúsculas/desordenadas a capitalización limpia.
 */
export function formatTitleCase(raw?: string | null): string {
  if (!raw) return 'No informado';
  const cleaned = raw.trim().replace(/\s+/g, ' ');
  if (!cleaned) return 'No informado';

  return cleaned
    .toLowerCase()
    .split(' ')
    .map((word, index) => {
      if (index > 0 && LOWERCASE_WORDS.has(word)) {
        return word;
      }
      return word.charAt(0).toUpperCase() + word.slice(1);
    })
    .join(' ');
}

function parseCoordinate(value?: string | null): number | null {
  if (!value) return null;
  const normalized = value.trim().replace(',', '.');
  if (!normalized) return null;
  const parsed = Number.parseFloat(normalized);
  return Number.isFinite(parsed) ? parsed : null;
}

function normalizePhone(raw?: string | null): {
  telefono: string;
  telefonoHref: string | null;
} {
  const trimmed = (raw ?? '').trim();
  const digits = trimmed.replace(/\D/g, '');
  if (!digits) {
    return { telefono: 'No informado', telefonoHref: null };
  }
  const href = digits.startsWith('56') ? `tel:+${digits}` : `tel:+56${digits}`;
  return { telefono: trimmed, telefonoHref: href };
}

function formatTime(raw?: string | null): string {
  const trimmed = (raw ?? '').trim();
  if (!trimmed) return '--:--';
  return trimmed.length >= 5 ? trimmed.slice(0, 5) : trimmed;
}

/**
 * Transforma un registro crudo de la API de MINSAL en el DTO limpio para el cliente.
 */
export function mapFarmaciaApiToClient(
  farmaciaApi: FarmaciaApiDto,
): FarmaciaClientDto {
  const horaApertura = formatTime(farmaciaApi.funcionamiento_hora_apertura);
  const horaCierre = formatTime(farmaciaApi.funcionamiento_hora_cierre);
  const { telefono, telefonoHref } = normalizePhone(farmaciaApi.local_telefono);

  const rawRegion = farmaciaApi.fk_region ?? farmaciaApi.local_region ?? '';
  const region = rawRegion.trim() ? rawRegion.trim() : 'No informada';

  return {
    id: String(farmaciaApi.local_id ?? '').trim() || `${farmaciaApi.local_nombre}-${farmaciaApi.comuna_nombre}`,
    nombre: formatTitleCase(farmaciaApi.local_nombre),
    comuna: formatTitleCase(farmaciaApi.comuna_nombre),
    localidad: formatTitleCase(farmaciaApi.localidad_nombre),
    direccion: formatTitleCase(farmaciaApi.local_direccion),
    horario: `${horaApertura} - ${horaCierre}`,
    horaApertura,
    horaCierre,
    funcionamientoDia: formatTitleCase(farmaciaApi.funcionamiento_dia),
    telefono,
    telefonoHref,
    region,
    estadoTurno: 'DE TURNO',
    coordenadas: {
      lat: parseCoordinate(farmaciaApi.local_lat),
      lng: parseCoordinate(farmaciaApi.local_lng),
    },
  };
}

/**
 * Transforma un listado de farmacias externas al formato del cliente.
 */
export function mapFarmaciasApiToClient(
  farmaciasApi: FarmaciaApiDto[],
): FarmaciaClientDto[] {
  if (!Array.isArray(farmaciasApi)) {
    return [];
  }
  return farmaciasApi.map(mapFarmaciaApiToClient);
}
