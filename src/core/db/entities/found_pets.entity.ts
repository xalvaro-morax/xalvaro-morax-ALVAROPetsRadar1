import { Entity, PrimaryGeneratedColumn, Column } from "typeorm";
import type { Point } from "typeorm";
import { PetSpecie } from "src/core/enums/pet-specie.enum";
import { PetColor } from "src/core/enums/pet-color.enum";
import { PetSize } from "src/core/enums/pet-size.enum";

@Entity("found_pets")
export class FoundPet {

    @PrimaryGeneratedColumn()
    id!: number;

    @Column( { type: 'int'})
    species!: PetSpecie;

    @Column({ nullable: true })
    breed?: string;

    @Column({ type: 'int'})
    color!: PetColor;

    @Column({ type: 'int'})
    size!: PetSize;

    @Column()
    description!: string;

    @Column({ nullable: true })
    photo_url?: string;

    @Column()
    finder_name! : string;

    @Column()
    finder_email! : string;

    @Column()
    finder_phone! : string;
    
    @Column({ type: 'geometry', spatialFeatureType: 'Point', srid: 4326 })
    location!: Point;

    @Column()
    address!: string;

    @Column()
    found_date!: Date;

    @Column({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
    created_at!: Date;
    
    @Column({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP', onUpdate: 'CURRENT_TIMESTAMP' })
    updated_at!: Date;
}