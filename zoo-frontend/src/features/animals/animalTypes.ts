export const ANIMAL_CATEGORIES = [
  "Bird",      
  "Mammal",  
  "Reptile",   
  "Fish",      
  "Insect",    
  "Amphibian", 
];

export const ANIMAL_DIET_TYPES = ["Carnivore", "Herbivore", "Omnivore"];

export type Animal = {
  id: number;
  species: string;
  category: string;
  diet: string;
  habitat: string;
  age?: number;
  weight?: number;
  location?: string;
  description?: string;
};
