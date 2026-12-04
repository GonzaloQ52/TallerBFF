import { Injectable, Logger } from '@nestjs/common';
import axios from 'axios';
import { FarmaciaApiDto } from './dto/farmacia-api.dto.js';
import {
  FarmaciaClientDto,
  FarmaciasResponseClientDto,
} from './dto/farmacia-client.dto.js';
import { mapFarmaciasApiToClient } from './mapper/farmacias.mapper.js';

const FARMACIAS_API_URL =
  process.env.FARMACIAS_API_URL ??
  'https://midas.minsal.cl/farmacia_v2/WS/getLocalesTurnos.php';

const REQUEST_TIMEOUT_MS = Number(process.env.FARMACIAS_TIMEOUT_MS ?? 8000);

export interface FarmaciasFilter {
  comuna?: string;
  region?: string;
}

@Injectable()
export class FarmaciasService {
  private readonly logger = new Logger(FarmaciasService.name);

  /**
   * Obtiene farmacias de turno desde MINSAL, aplica filtros opcionales
   * y entrega una respuesta degradada estructurada ante caídas o timeouts.
   */
  async findAll(
    filter: FarmaciasFilter = {},
  ): Promise<FarmaciasResponseClientDto> {
    try {
      const response = await axios.get<FarmaciaApiDto[]>(FARMACIAS_API_URL, {
        timeout: REQUEST_TIMEOUT_MS,
      });

      if (!Array.isArray(response.data)) {
        throw new Error('La API externa no retornó un listado válido.');
      }

      const mapped = mapFarmaciasApiToClient(response.data);
      const filtered = this.applyFilters(mapped, filter);

      return {
        items: filtered,
        total: filtered.length,
        degraded: false,
        source: 'minsal-api',
        message: 'Datos obtenidos correctamente desde la API de MINSAL.',
        timestamp: new Date().toISOString(),
      };
    } catch (error) {
      const reason =
        error instanceof Error ? error.message : 'Error desconocido';
      this.logger.warn(
        `Fallo al consultar MINSAL (${reason}). Se entrega respuesta fallback degradada.`,
      );

      return {
        items: [],
        total: 0,
        degraded: true,
        source: 'fallback',
        message:
          'El servicio externo de MINSAL no respondió o superó el tiempo de espera. Se entrega una respuesta degradada controlada.',
        timestamp: new Date().toISOString(),
      };
    }
  }

  private applyFilters(
    items: FarmaciaClientDto[],
    { comuna, region }: FarmaciasFilter,
  ): FarmaciaClientDto[] {
    const comunaQuery = comuna?.trim().toLowerCase() ?? '';
    const regionQuery = region?.trim().toLowerCase() ?? '';

    return items.filter((farmacia) => {
      const matchesComuna =
        !comunaQuery || farmacia.comuna.toLowerCase().includes(comunaQuery);
      const matchesRegion =
        !regionQuery || farmacia.region.toLowerCase().includes(regionQuery);
      return matchesComuna && matchesRegion;
    });
  }
}
