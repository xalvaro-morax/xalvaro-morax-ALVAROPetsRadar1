import { envs } from "src/config/envs";
import { DataSource, DataSourceOptions } from "typeorm";
import { FoundPet } from "./entities/found_pets.entity";
import { Incident } from "./entities/incident.entity";
import { LostPet } from "./entities/lost_pets.entity";

export const dataSourceOptions: DataSourceOptions = {

    host: envs.DB_HOST,
    type: 'postgres',
    port: envs.DB_PORT,
    username: envs.DB_USER,
    password: envs.DB_PASSWORD,
    database: envs.DB_NAME,
    entities: [FoundPet, LostPet, Incident],

    synchronize: false,
    migrationsRun: true,
    migrations: ["dist/core/db/migrations/*"]
}

export const dataSource = new DataSource(dataSourceOptions);