import { Injectable, HttpException, HttpStatus } from '@nestjs/common';
import { HttpService } from '@nestjs/axios';
import { firstValueFrom } from 'rxjs';
import { PersonajeDto } from './dto/character.dto';

interface RickMortyCharacter {
  id: number;
  name: string;
  species: string;
  status: string;
  image: string;
  origin: { name: string };
}

@Injectable()
export class RickmortyService {
    constructor(private readonly httpService: HttpService) {}

    async obtenerTodos(page: number = 1): Promise<{ personajes: PersonajeDto[]; hayMas: boolean }> {
    try {
        const { data } = await firstValueFrom(
            this.httpService.get(`https://rickandmortyapi.com/api/character?page=${page}`)
        );

        const soloHumanos = data.results.filter((c: RickMortyCharacter) => c.species === 'Human');

        return {
            personajes: soloHumanos.map((c: RickMortyCharacter) => ({
                id: c.id,
                nombre: c.name,
                origen: c.origin.name,
                imagen: c.image,
                estado: c.status
            })),
            hayMas: !!data.info.next
        };
    } catch (error) {
        throw new HttpException(
            'Error al obtener personajes de Rick & Morty',
            HttpStatus.BAD_GATEWAY
        );
    }
}
}
