import { Test, TestingModule } from '@nestjs/testing';
import { RickmortyController } from './rickmorty.controller';

describe('RickmortyController', () => {
  let controller: RickmortyController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [RickmortyController],
    }).compile();

    controller = module.get<RickmortyController>(RickmortyController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
