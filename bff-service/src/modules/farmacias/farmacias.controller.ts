import { Controller, Get, Query } from '@nestjs/common';
import { FarmaciasService } from './farmacias.service.js';
import { FarmaciasResponseClientDto } from './dto/farmacia-client.dto.js';

@Controller('api/farmacias')
export class FarmaciasController {
  constructor(private readonly farmaciasService: FarmaciasService) {}

  @Get()
  findAll(
    @Query('comuna') comuna?: string,
    @Query('region') region?: string,
  ): Promise<FarmaciasResponseClientDto> {
    return this.farmaciasService.findAll({ comuna, region });
  }
}
