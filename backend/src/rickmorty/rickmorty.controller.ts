import { Controller, Get, Query } from '@nestjs/common';
import { RickmortyService } from './rickmorty.service';

@Controller()
export class RickmortyController {
    constructor(private readonly rickmortyService: RickmortyService) {}

    @Get('humanos')
    obtenerTodos(@Query('page') page: string = '1') {
        return this.rickmortyService.obtenerTodos(Number(page));
    }
}