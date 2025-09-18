import type { Animal } from "../features/animals/animalTypes";
import type { FilterCriteria } from "../types/componentTypes";


/**
 * Filter animals based on visitor search criteria
 * Supports searching by category or species as per requirements
 */
export function filterAnimals(
  animals: Animal[],
  filters: FilterCriteria
): Animal[] {
  return animals.filter((animal) => {
    // Search filter - searches across species and category
    if (filters.search) {
      const searchTerm = filters.search.toLowerCase().trim();
      const matchesSearch =
        animal.species.toLowerCase().includes(searchTerm) ||
        animal.category.toLowerCase().includes(searchTerm) ||
        (animal.description &&
          animal.description.toLowerCase().includes(searchTerm));

      if (!matchesSearch) return false;
    }

    // Category filter - FIXED: case-insensitive
    if (
      filters.category &&
      animal.category.toLowerCase() !== filters.category.toLowerCase()
    ) {
      return false;
    }

    // Species filter (partial match for better UX)
    if (filters.species) {
      const speciesMatch = animal.species
        .toLowerCase()
        .includes(filters.species.toLowerCase().trim());
      if (!speciesMatch) return false;
    }

    // Diet type filter - FIXED: case-insensitive
    if (
      filters.diet &&
      animal.diet.toLowerCase() !== filters.diet.toLowerCase()
    ) {
      return false;
    }

    // Habitat filter (partial match for better UX)
    if (filters.habitat) {
      const habitatMatch = animal.habitat
        .toLowerCase()
        .includes(filters.habitat.toLowerCase().trim());
      if (!habitatMatch) return false;
    }

    return true;
  });
}

/**
 * Sort animals with primary and secondary sorting
 * Default: species (primary) and diet (secondary) as per requirements
 */
export function sortAnimals(
  animals: Animal[],
  sortBy: string,
  order: "asc" | "desc" = "asc"
): Animal[] {
  return [...animals].sort((a, b) => {
    const getValue = (animal: Animal, field: string): string => {
      const value = animal[field as keyof Animal];
      return (value?.toString() || "").toLowerCase();
    };

    // Primary sort
    const aValue = getValue(a, sortBy);
    const bValue = getValue(b, sortBy);

    let comparison = aValue.localeCompare(bValue);
    if (order === "desc") comparison *= -1;

    // Secondary sort by diet if primary values are equal and not already sorting by diet
    if (comparison === 0 && sortBy !== "diet") {
      const aDiet = getValue(a, "diet");
      const bDiet = getValue(b, "diet");
      comparison = aDiet.localeCompare(bDiet);
    }

    return comparison;
  });
}

/**
 * Get unique values for filter dropdowns
 */
export function getUniqueValues(
  animals: Animal[],
  field: keyof Animal
): string[] {
  const values = animals
    .map((animal) => animal[field])
    .filter((value, index, array) => value && array.indexOf(value) === index)
    .sort();

  return values as string[];
}

/**
 * Get animals count by category for summary statistics
 */
export function getAnimalCountByCategory(
  animals: Animal[]
): Record<string, number> {
  return animals.reduce((counts, animal) => {
    counts[animal.category] = (counts[animal.category] || 0) + 1;
    return counts;
  }, {} as Record<string, number>);
}

/**
 * Get animals count by diet type for summary statistics
 */
export function getAnimalCountByDiet(
  animals: Animal[]
): Record<string, number> {
  return animals.reduce((counts, animal) => {
    counts[animal.diet] = (counts[animal.diet] || 0) + 1;
    return counts;
  }, {} as Record<string, number>);
}

/**
 * Search animals with advanced criteria
 * Useful for more complex search functionality
 */
export function searchAnimals(
  animals: Animal[],
  searchTerm: string,
  searchFields: (keyof Animal)[] = ["species", "category", "description"]
): Animal[] {
  if (!searchTerm.trim()) return animals;

  const term = searchTerm.toLowerCase().trim();

  return animals.filter((animal) =>
    searchFields.some((field) => {
      const value = animal[field];
      return value && value.toString().toLowerCase().includes(term);
    })
  );
}
