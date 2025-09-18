export interface LoadingStates {
  [key: string]: boolean;
}

export interface FilterState {
  search: string;
  category: string;
  species: string;
  diet: string;
  habitat: string;
}

export interface UserFilterState {
  search: string;
  role: string;
}

export interface SpecimenFilterState {
  search: string;
}

export interface RoleBadgeColors {
  EMPLOYEE: string;
  MANAGER: string;
  ADMIN: string;
  [key: string]: string;
}

export interface CategoryCount {
  [category: string]: number;
}

export interface DietCount {
  [diet: string]: number;
}

export interface FilterCriteria {
  search: string;
  category: string;
  species: string;
  diet: string;
  habitat: string;
}
