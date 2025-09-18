export type Specimen = {
  id: number;
  name: string;
  age: number;
  weight: number;
  location: string;
  imageUrls: {
    [key: string]: string;
  };
  animalId: number;
};

export interface CreateSpecimenData {
  name: string;
  age: number;
  weight: number;
  location: string;
  animalId: number;
}

export interface UpdateSpecimenData extends CreateSpecimenData {
  id: number;
}
