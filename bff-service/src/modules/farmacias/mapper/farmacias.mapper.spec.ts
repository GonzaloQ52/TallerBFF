import {
  formatTitleCase,
  mapFarmaciaApiToClient,
  mapFarmaciasApiToClient,
} from './farmacias.mapper.js';
import { FarmaciaApiDto } from '../dto/farmacia-api.dto.js';

const mockFarmaciaApi: FarmaciaApiDto = {
  local_id: '42',
  local_nombre: 'FARMACIA CRUZ VERDE',
  comuna_nombre: 'VIÑA DEL MAR',
  localidad_nombre: 'VIÑA DEL MAR',
  local_direccion: 'AV. LIBERTAD 1234',
  funcionamiento_hora_apertura: '08:00:00',
  funcionamiento_hora_cierre: '22:00:00',
  local_telefono: '+56 32 260 1234',
  local_lat: '-33.0150',
  local_lng: '-71.5500',
  funcionamiento_dia: 'TODOS LOS DIAS',
  fk_region: '5',
};

describe('farmacias.mapper', () => {
  it('should normalize uppercase strings to title case', () => {
    expect(formatTitleCase('FARMACIA DEL DR. SIMI')).toBe(
      'Farmacia del Dr. Simi',
    );
  });

  it('should map FarmaciaApiDto to FarmaciaClientDto with clean fields', () => {
    const result = mapFarmaciaApiToClient(mockFarmaciaApi);

    expect(result.id).toBe('42');
    expect(result.nombre).toBe('Farmacia Cruz Verde');
    expect(result.comuna).toBe('Viña del Mar');
    expect(result.direccion).toBe('Av. Libertad 1234');
    expect(result.horario).toBe('08:00 - 22:00');
    expect(result.horaApertura).toBe('08:00');
    expect(result.horaCierre).toBe('22:00');
    expect(result.telefonoHref).toBe('tel:+56322601234');
    expect(result.region).toBe('5');
    expect(result.estadoTurno).toBe('DE TURNO');
    expect(result.coordenadas.lat).toBeCloseTo(-33.015);
    expect(result.coordenadas.lng).toBeCloseTo(-71.55);
  });

  it('should handle invalid coordinates and empty phone gracefully', () => {
    const result = mapFarmaciaApiToClient({
      ...mockFarmaciaApi,
      local_lat: 'invalid',
      local_lng: '',
      local_telefono: '   ',
    });

    expect(result.coordenadas.lat).toBeNull();
    expect(result.coordenadas.lng).toBeNull();
    expect(result.telefono).toBe('No informado');
    expect(result.telefonoHref).toBeNull();
  });

  it('should map arrays and handle empty inputs', () => {
    expect(mapFarmaciasApiToClient([mockFarmaciaApi])).toHaveLength(1);
    expect(mapFarmaciasApiToClient([])).toEqual([]);
  });
});
