import { Module } from '@nestjs/common';
import { HttpModule } from '@nestjs/axios';
import { RickmortyController } from './rickmorty.controller';
import { RickmortyService } from './rickmorty.service';

@Module({
  imports: [HttpModule],
  controllers: [RickmortyController],
  providers: [RickmortyService]
})
export class RickmortyModule {}
