import { Controller, Get, Post, Body } from '@nestjs/common';
import { PetsService } from './pets.service';
import type { LostPetCDto, FoundPetCDto } from 'src/core/interfaces/pets.interface';
import type { LostPet } from 'src/core/db/entities/lost_pets.entity';
import type { FoundPet } from 'src/core/db/entities/found_pets.entity';

@Controller('pets')
export class PetsController {

    constructor(private readonly petsService: PetsService) {}

    @Get('/lost-pets')
    async getLostPets(): Promise<LostPet[]> {
        return await this.petsService.getLostPets();
    }

    @Get('/found-pets')
    async getFoundPets(): Promise<FoundPet[]> {
        return await this.petsService.getFoundPets();
    }

    @Post('/lost-pets')
    async createLostPet(@Body() petData: LostPetCDto): Promise<Boolean> {
        return await this.petsService.createLostPet(petData);
    }

    @Post('/found-pets')
    async createFoundPet(@Body() petData: FoundPetCDto): Promise<Boolean> {
        return await this.petsService.createFoundPet(petData);
    }
}
