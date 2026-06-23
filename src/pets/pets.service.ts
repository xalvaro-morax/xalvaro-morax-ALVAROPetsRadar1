import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { FoundPet } from 'src/core/db/entities/found_pets.entity';
import { LostPet } from 'src/core/db/entities/lost_pets.entity';
import type { EmailOptions } from 'src/core/interfaces/mail-options.interface';
import type { LostPetCDto, FoundPetCDto } from 'src/core/interfaces/pets.interface';
import { generateMapBoxImage, generateMapBoxImageTwoPoints } from 'src/core/utils/utils';
import { EmailService } from 'src/email/email.service';
import { Repository } from 'typeorm';
import { generateLostPetEmailTemplate } from './templates/lostpet-email.template';
import { generateFoundPetEmailTemplate } from './templates/foundpet-email.template';

@Injectable()
export class PetsService {

    constructor(
        @InjectRepository(FoundPet)
        private readonly foundPetRepository: Repository<FoundPet>,

        @InjectRepository(LostPet)
        private readonly lostPetRepository: Repository<LostPet>,

        private readonly emailService: EmailService,
    ) {}

    async getLostPets(): Promise<LostPet[]> {
        return await this.lostPetRepository.find({
            where: { is_active: true },
            order: { created_at: 'DESC' },
        });
    }

    async getFoundPets(): Promise<FoundPet[]> {
        return await this.foundPetRepository.find({
            order: { created_at: 'DESC' },
        });
    }

    async createLostPet(petData: LostPetCDto): Promise<Boolean> {
        const newLostPet = this.lostPetRepository.create({
            name: petData.name,
            species: petData.species,
            breed: petData.breed,
            color: petData.color,
            size: petData.size,
            description: petData.description,
            photo_url: petData.photo_url,
            owner_name: petData.owner_name,
            owner_email: petData.owner_email,
            owner_phone: petData.owner_phone,
            location: {
                type: 'Point',
                coordinates: [petData.location.longitude, petData.location.latitude],
            },
            address: petData.address,
            lost_date: petData.lost_date,
        });

        await this.lostPetRepository.save(newLostPet);

        const mapUrl = generateMapBoxImage(
            petData.location.latitude,
            petData.location.longitude,
        );

        const options: EmailOptions = {
            to: petData.owner_email,
            subject: `Registro de mascota perdida: ${petData.name}`,
            html: generateLostPetEmailTemplate(newLostPet, mapUrl),
        };

        return await this.emailService.sendEmail(options);
    }

    async createFoundPet(petData: FoundPetCDto): Promise<Boolean> {
        const newFoundPet = this.foundPetRepository.create({
            species: petData.species,
            breed: petData.breed,
            color: petData.color,
            size: petData.size,
            description: petData.description,
            photo_url: petData.photo_url,
            finder_name: petData.finder_name,
            finder_email: petData.finder_email,
            finder_phone: petData.finder_phone,
            location: {
                type: 'Point',
                coordinates: [petData.location.longitude, petData.location.latitude],
            },
            address: petData.address,
            found_date: petData.found_date,
        });

        await this.foundPetRepository.save(newFoundPet);

        const nearbyLostPets = await this.lostPetRepository
            .createQueryBuilder('lp')
            .where('lp.is_active = true')
            .andWhere(
                `ST_DWithin(
                    lp.location::geography,
                    ST_SetSRID(ST_MakePoint(:lng, :lat), 4326)::geography,
                    500
                )`,
                { lng: petData.location.longitude, lat: petData.location.latitude },
            )
            .orderBy(
                `ST_Distance(
                    lp.location::geography,
                    ST_SetSRID(ST_MakePoint(:lng, :lat), 4326)::geography
                )`,
                'ASC',
            )
            .setParameter('lng', petData.location.longitude)
            .setParameter('lat', petData.location.latitude)
            .getMany();

        // Notificar a cada dueño de mascota perdida cercana
        for (const lostPet of nearbyLostPets) {
            const lostLon = (lostPet.location as any).coordinates[0] as number;
            const lostLat = (lostPet.location as any).coordinates[1] as number;

            const mapUrl = generateMapBoxImageTwoPoints(
                lostLat,
                lostLon,
                petData.location.latitude,
                petData.location.longitude,
            );

            const options: EmailOptions = {
                to: lostPet.owner_email,
                subject: `¡Posible avistamiento de ${lostPet.name}!`,
                html: generateFoundPetEmailTemplate(newFoundPet, lostPet, mapUrl),
            };

            await this.emailService.sendEmail(options);
        }

        return true;
    }
}
