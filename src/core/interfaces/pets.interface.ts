import { PetColor } from "../enums/pet-color.enum";
import { PetSize } from "../enums/pet-size.enum";
import { PetSpecie } from "../enums/pet-specie.enum";

export interface LostPetCDto {
    name: string;
    species: PetSpecie;
    breed: string;
    color: PetColor;
    size: PetSize;
    description: string;
    photo_url?: string;
    owner_name: string;
    owner_email: string;
    owner_phone: string;
    location: {
        latitude: number;
        longitude: number;
    };
    address: string;
    lost_date: Date;
}

export interface FoundPetCDto {
    species: PetSpecie;
    breed?: string;
    color: PetColor;
    size: PetSize;
    description: string;
    photo_url?: string;
    finder_name: string;
    finder_email: string;
    finder_phone: string;
    location: {
        latitude: number;
        longitude: number;
    };
    address: string;
    found_date: Date;
}