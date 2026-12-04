import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { FarmaciasModule } from './modules/farmacias/farmacias.module';

@Module({
  imports: [FarmaciasModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}