import { jest } from '@jest/globals';
import { Test, TestingModule } from '@nestjs/testing';
import axios from 'axios';
import { FarmaciasService } from './farmacias.service.js';

const mockFarmaciasApi = [
  {
    local_id: '1',
    local_nombre: 'FARMACIA A',
    comuna_nombre: 'SANTIAGO',
    localidad_nombre: 'SANTIAGO CENTRO',
    local_direccion: 'CALLE 1',
    funcionamiento_hora_apertura: '09:00:00',
    funcionamiento_hora_cierre: '21:00:00',
    local_telefono: '222111000',
    local_lat: '-33.45',
    local_lng: '-70.65',
    funcionamiento_dia: 'LUNES A VIERNES',
    fk_region: '13',
  },
  {
    local_id: '2',
    local_nombre: 'FARMACIA B',
    comuna_nombre: 'VALPARAISO',
    localidad_nombre: 'VALPARAISO',
    local_direccion: 'CALLE 2',
    funcionamiento_hora_apertura: '10:00:00',
    funcionamiento_hora_cierre: '20:00:00',
    local_telefono: '322111000',
    local_lat: '-33.05',
    local_lng: '-71.60',
    funcionamiento_dia: 'TODOS LOS DIAS',
    fk_region: '5',
  },
];

describe('FarmaciasService', () => {
  let service: FarmaciasService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [FarmaciasService],
    }).compile();

    service = module.get<FarmaciasService>(FarmaciasService);
  });

  afterEach(() => {
    jest.restoreAllMocks();
  });

  it('should return mapped farmacias and metadata on success', async () => {
    jest
      .spyOn(axios, 'get')
      .mockResolvedValueOnce({ data: mockFarmaciasApi });

    const result = await service.findAll();

    expect(result.degraded).toBe(false);
    expect(result.source).toBe('minsal-api');
    expect(result.total).toBe(2);
    expect(result.items[0].nombre).toBe('Farmacia A');
  });

  it('should filter by comuna and region combined', async () => {
    jest
      .spyOn(axios, 'get')
      .mockResolvedValueOnce({ data: mockFarmaciasApi });

    const result = await service.findAll({ comuna: 'valparaiso', region: '5' });

    expect(result.total).toBe(1);
    expect(result.items[0].id).toBe('2');
  });

  it('should return structured degraded fallback response when external API fails', async () => {
    jest
      .spyOn(axios, 'get')
      .mockRejectedValueOnce(new Error('timeout of 8000ms exceeded'));

    const result = await service.findAll();

    expect(result.degraded).toBe(true);
    expect(result.source).toBe('fallback');
    expect(result.items).toEqual([]);
    expect(result.total).toBe(0);
    expect(result.message).toContain('degradada');
  });
});
