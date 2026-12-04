import { jest } from '@jest/globals';
import { Test, TestingModule } from '@nestjs/testing';
import { FarmaciasController } from './farmacias.controller.js';
import { FarmaciasService } from './farmacias.service.js';
import { FarmaciasResponseClientDto } from './dto/farmacia-client.dto.js';

const mockResponse: FarmaciasResponseClientDto = {
  items: [
    {
      id: '1',
      nombre: 'Farmacia A',
      comuna: 'Santiago',
      localidad: 'Santiago Centro',
      direccion: 'Calle 1',
      horario: '09:00 - 21:00',
      horaApertura: '09:00',
      horaCierre: '21:00',
      telefono: '222111000',
      telefonoHref: 'tel:+56222111000',
      coordenadas: { lat: -33.45, lng: -70.65 },
      funcionamientoDia: 'Lunes a Viernes',
      region: '13',
      estadoTurno: 'DE TURNO',
    },
  ],
  total: 1,
  degraded: false,
  source: 'minsal-api',
  message: 'OK',
  timestamp: '2026-12-03T00:00:00.000Z',
};

const mockFarmaciasService = {
  findAll: jest.fn<FarmaciasService['findAll']>().mockResolvedValue(mockResponse),
};

describe('FarmaciasController', () => {
  let controller: FarmaciasController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [FarmaciasController],
      providers: [
        { provide: FarmaciasService, useValue: mockFarmaciasService },
      ],
    }).compile();

    controller = module.get<FarmaciasController>(FarmaciasController);
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  it('should forward comuna and region filters to service', async () => {
    const result = await controller.findAll('Santiago', '13');

    expect(mockFarmaciasService.findAll).toHaveBeenCalledWith({
      comuna: 'Santiago',
      region: '13',
    });
    expect(result.total).toBe(1);
  });
});
