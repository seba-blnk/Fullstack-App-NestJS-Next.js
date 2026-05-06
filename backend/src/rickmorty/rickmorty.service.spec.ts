import { Test, TestingModule } from '@nestjs/testing';
import { RickmortyService } from './rickmorty.service';

describe('RickmortyService', () => {
  let service: RickmortyService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [RickmortyService],
    }).compile();

    service = module.get<RickmortyService>(RickmortyService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
