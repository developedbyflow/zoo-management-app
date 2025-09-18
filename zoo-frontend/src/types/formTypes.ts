export interface AnimalFormData {
  species: string;
  category: string;
  diet: string;
  habitat: string;
  age?: number;
  weight?: number;
  location?: string;
  description?: string;
}

export interface UserFormData {
  username: string;
  email: string;
  password?: string;
  role: string;
}

export interface SpecimenFormData {
  name: string;
  age: number;
  weight: number;
  location: string;
  animalId: number;
}