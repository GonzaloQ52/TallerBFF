import { Module } from '@nestjs/common';
import { FarmaciasController } from './farmacias.controller.js';
import { FarmaciasService } from './farmacias.service.js';

@Module({
  controllers: [FarmaciasController],
  providers: [FarmaciasService],
})
export class FarmaciasModule {}
