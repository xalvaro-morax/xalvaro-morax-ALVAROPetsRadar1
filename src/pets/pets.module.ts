import { Module } from '@nestjs/common';
import { PetsController } from './pets.controller';
import { PetsService } from './pets.service';
import { FoundPet } from 'src/core/db/entities/found_pets.entity';
import { LostPet } from 'src/core/db/entities/lost_pets.entity';
import { TypeOrmModule } from '@nestjs/typeorm';
import { EmailModule } from 'src/email/email.module';

@Module({
  imports: [
    EmailModule,

    // Indicarle a que entidades de la base de datos puede acceder este modulo.
    TypeOrmModule.forFeature([LostPet, FoundPet])
  ],
  controllers: [PetsController],
  providers: [PetsService]
})
export class PetsModule {}
