import { Entity, PrimaryGeneratedColumn, Column } from "typeorm";
import type { Point } from "typeorm";
import { PetSpecie } from "src/core/enums/pet-specie.enum";
import { PetColor } from "src/core/enums/pet-color.enum";
import { PetSize } from "src/core/enums/pet-size.enum";

@Entity("lost_pets")
export class LostPet {

    @PrimaryGeneratedColumn()
    id!: number;

    @Column()
    name!: string;

    @Column({ type: 'int'})
    species!: PetSpecie;

    @Column()
    breed!: string;

    @Column({ type: 'int'})
    color!: PetColor;

    @Column({ type: 'int'})
    size!: PetSize;

    @Column()
    description!: string;

    @Column({ nullable: true })
    photo_url?: string;

    @Column()
    owner_name! : string;

    @Column()
    owner_email! : string;

    @Column()
    owner_phone! : string;
    
    @Column({ type: 'geometry', spatialFeatureType: 'Point', srid: 4326 })
    location!: Point;

    @Column()
    address!: string;

    @Column()
    lost_date!: Date;

    @Column({ type: 'boolean', default: true })
    is_active!: boolean;

    @Column({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
    created_at!: Date;

    @Column({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP', onUpdate: 'CURRENT_TIMESTAMP' })
    updated_at!: Date;

}