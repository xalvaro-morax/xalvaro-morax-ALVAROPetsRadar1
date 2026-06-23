import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { IncidentCDto } from 'src/core/interfaces/incident.interface';
import { EmailOptions } from 'src/core/interfaces/mail-options.interface';
import { Incident } from 'src/core/db/entities/incident.entity';
import { EmailService } from 'src/email/email.service';
import { CacheService } from 'src/cache/cache.service';
import { logger } from 'src/config/logger';
import { Repository } from 'typeorm';
import { generateIncidentEmailTemplate } from './templates/incident-email.template';

const CACHE_KEY_ALL_INCIDENTS = 'incidents:all';

@Injectable()
export class IncidentsService {
    constructor(
        @InjectRepository(Incident)
        private readonly incidentRepository: Repository<Incident>,
        private readonly emailService: EmailService,
        private readonly cacheService: CacheService,
    ) {}

    async getIncidentByRadius(
        lat: number,
        lon: number,
        radius: number,
    ): Promise<Incident[]> {
        try {
            logger.info(
                `Buscando incidentes en ${lat}, ${lon} en un radio de ${radius} m`,
            );
            const incidents = await this.incidentRepository
                .createQueryBuilder('incident')
                .where(
                    `
                       ST_DWithin(
                        incident.location::geography,
                        ST_SetSRID(ST_MakePoint(:lon, :lat), 4326)::geography,
                        :radius
                    )    
                    `,
                    { lon, lat, radius },
                )
                .getMany();
            logger.info(`${incidents.length} incidentes encontrados en un radio de ${radius} m`);
            return incidents;
        } catch (error) {
            console.error(error);
            return [];
        }
    }

    async getIncidents(): Promise<Incident[]> {
        try {
            logger.info('[IncidentService] Consultando incidentes en cache...');
            const data =
                await this.cacheService.get<Incident[]>(CACHE_KEY_ALL_INCIDENTS);

            if (data && data.length > 0) {
                logger.info('[IncidentService] Incidentes en cache');
                return data;
            }

            logger.info('[IncidentService] Trayendo todos los incidentes...');
            const incidents = await this.incidentRepository.find();
            logger.info('[IncidentService] Guardando incidentes en cache');
            await this.cacheService.set(CACHE_KEY_ALL_INCIDENTS, incidents);
            logger.info(
                `[IncidentService] Se obtuvieron ${incidents.length} incidentes`,
            );
            return incidents;
        } catch (error) {
            console.error('[IncidentService] Error al traer los incidentes');
            console.error(error);
            return [];
        }
    }

    async createIncident(incident: IncidentCDto): Promise<Boolean> {
        const newIncident = this.incidentRepository.create({
            title: incident.title,
            description: incident.description,
            type: incident.type,
            location: {
                type: 'Point',
                coordinates: [incident.lon, incident.lat],
            },
        });
        logger.info('Creando Incidente');
        await this.incidentRepository.save(newIncident);
        await this.cacheService.delete(CACHE_KEY_ALL_INCIDENTS);
        logger.info('Mandando correo');
        const template = generateIncidentEmailTemplate(incident);
        const options: EmailOptions = {
            to: 'devjdfr@gmail.com',
            subject: incident.title,
            html: template,
        };
        const result = await this.emailService.sendEmail(options);
        return result;
    }
}
