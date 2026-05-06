import { Module } from '@nestjs/common';
import { RickmortyModule } from './rickmorty/rickmorty.module';


@Module({
  imports: [RickmortyModule]
})
export class AppModule {}
