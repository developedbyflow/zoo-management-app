import { useState, useEffect, useCallback } from "react";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";

import { animalService } from "./animalService";
import type { AnimalFormData } from "../../types/formTypes";
import type { Animal } from "./animalTypes";
import { useAuthContext } from "../../contexts/AuthContext/AuthContext";
import { useLanguageContext } from "../../contexts/LanguageContext/LanguageContext";
import { filterAnimals } from "../../utils/dataFilters";
import { USER_ROLES } from "../users/userTypes";
import { hasEmployeeAccess } from "../../utils/authUtils";
import {
  handleApiError,
  handleUnauthorizedAction,
} from "../../utils/errorUtils";

export function useAnimals() {
  const { hasRole } = useAuthContext();
  const { t } = useLanguageContext();
  const [animals, setAnimals] = useState<Animal[]>([]);
  const [filteredAnimals, setFilteredAnimals] = useState<Animal[]>([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingAnimal, setEditingAnimal] = useState<Animal | null>(null);
  const [filters, setFilters] = useState({
    search: "", // This will be used for species search
    category: "",
    species: "",
    diet: "",
    habitat: "",
  });
  const [searchLoading, setSearchLoading] = useState(false);
  // Default sorting by species (primary) and diet (secondary) as per requirements
  const [sortBy, setSortBy] = useState("species");
  const secondarySortBy = "diet"; // Secondary sort by diet as per requirements
  const [sortOrder, setSortOrder] = useState<"asc" | "desc">("asc");
  const [showFilters, setShowFilters] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<AnimalFormData>();

  const sortOptions = [
    { value: "species", label: t("animals.species") },
    { value: "category", label: t("animals.category") },
    { value: "diet", label: t("animals.diet") },
    { value: "habitat", label: t("animals.habitat") },
  ];

  const performSearch = useCallback(
    async (searchTerm: string, categoryFilter: string) => {
      try {
        setSearchLoading(true);

        // If only category filter is applied, use the dedicated filter endpoint
        if (
          categoryFilter &&
          categoryFilter.trim() &&
          (!searchTerm || !searchTerm.trim())
        ) {
          const data = await animalService.filterByCategory(
            categoryFilter.trim()
          );
          setAnimals(data || []);
          return;
        }

        // Otherwise, use the combined search endpoint
        const searchParams: { species?: string; category?: string } = {};

        if (searchTerm && searchTerm.trim()) {
          searchParams.species = searchTerm.trim();
        }

        if (categoryFilter && categoryFilter.trim()) {
          searchParams.category = categoryFilter.trim();
        }

        const data = await animalService.searchAnimals(searchParams);
        setAnimals(data || []);
      } catch (error) {
        console.error("Error searching animals:", error);
        setAnimals([]);

        // Show user-friendly error message
        if (
          !hasRole(USER_ROLES.EMPLOYEE) &&
          !hasRole(USER_ROLES.MANAGER) &&
          !hasRole(USER_ROLES.ADMIN)
        ) {
          toast.error(t("common.loadError"));
        } else {
          toast.error(t("common.error"));
        }
      } finally {
        setSearchLoading(false);
      }
    },
    [hasRole, t]
  );

  useEffect(() => {
    fetchAnimals();
  }, []);

  // Debounced search effect for species search only
  useEffect(() => {
    if (filters.category) {
      performSearch(filters.search, filters.category);
      return;
    }

    const timeoutId = setTimeout(() => {
      performSearch(filters.search, filters.category);
    }, 500);

    return () => clearTimeout(timeoutId);
  }, [filters.category, filters.search, performSearch]);

  // Client-side filtering for other filters (diet, habitat) and sorting
  useEffect(() => {
    let filtered = filterAnimals(animals, {
      ...filters,
      search: "", // Only exclude search as it's handled by server-side search
    });

    // Apply primary and secondary sorting as per requirements
    filtered = sortAnimalsWithSecondary(
      filtered,
      sortBy,
      secondarySortBy,
      sortOrder
    );

    setFilteredAnimals(filtered);
  }, [
    animals,
    filters.category,
    filters.species,
    filters.diet,
    filters.habitat,
    sortBy,
    sortOrder,
    secondarySortBy,
    filters,
  ]);

  // Enhanced sorting function that includes secondary sort by diet
  const sortAnimalsWithSecondary = (
    animals: Animal[],
    primarySort: string,
    secondarySort: string,
    order: "asc" | "desc"
  ) => {
    return animals.sort((a, b) => {
      // Primary sort
      const primaryA =
        a[primarySort as keyof Animal]?.toString().toLowerCase() || "";
      const primaryB =
        b[primarySort as keyof Animal]?.toString().toLowerCase() || "";

      let primaryComparison = primaryA.localeCompare(primaryB);
      if (order === "desc") primaryComparison *= -1;

      // If primary values are equal, sort by secondary (diet)
      if (primaryComparison === 0 && primarySort !== secondarySort) {
        const secondaryA =
          a[secondarySort as keyof Animal]?.toString().toLowerCase() || "";
        const secondaryB =
          b[secondarySort as keyof Animal]?.toString().toLowerCase() || "";
        return secondaryA.localeCompare(secondaryB);
      }

      return primaryComparison;
    });
  };

  const fetchAnimals = async () => {
    try {
      setLoading(true);
      const data = await animalService.getAnimals();
      setAnimals(data || []);
    } catch (error) {
      console.error("Error fetching animals:", error);
      setAnimals([]);

      // Show user-friendly error message for visitors
      if (
        !hasRole(USER_ROLES.EMPLOYEE) &&
        !hasRole(USER_ROLES.MANAGER) &&
        !hasRole(USER_ROLES.ADMIN)
      ) {
        toast.error(t("common.loadError"));
      } else {
        toast.error(t("common.error"));
      }
    } finally {
      setLoading(false);
    }
  };

  const handleFilterChange = (field: string, value: string) => {
    setFilters((prev) => ({ ...prev, [field]: value }));
  };

  const clearFilters = () => {
    setFilters({
      search: "",
      category: "",
      species: "",
      diet: "",
      habitat: "",
    });
  };

  const openModal = (animal?: Animal | null) => {
    // Only allow modal opening for employees
    if (!hasEmployeeAccess(hasRole)) {
      return;
    }

    setEditingAnimal(animal ?? null);
    if (animal) {
      reset(animal);
    } else {
      // Explicitly clear all fields for add mode
      reset({
        species: "",
        category: "",
        diet: "",
        habitat: "",
        // location: "",
        // description: "",
      });
    }
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
    setEditingAnimal(null);
    reset();
  };

  const onSubmit = async (data: AnimalFormData) => {
    // Only employees can submit
    if (!hasEmployeeAccess(hasRole)) {
      handleUnauthorizedAction(t);
      return;
    }

    try {
      if (editingAnimal) {
        const updated = await animalService.updateAnimal(
          editingAnimal.id,
          data
        );
        setAnimals((prev) =>
          prev.map((animal) =>
            animal.id === editingAnimal.id ? updated : animal
          )
        );
        toast.success(t("common.success"));
      } else {
        const created = await animalService.createAnimal(data);
        setAnimals((prev) => [...prev, { ...created }]);
        toast.success(t("common.success"));
      }
      closeModal();
    } catch (error) {
      handleApiError(error, t);
    }
  };

  const handleDelete = async (id: number) => {
    // Only employees can delete
    if (!hasEmployeeAccess(hasRole)) {
      handleUnauthorizedAction(t);
      return;
    }

    if (window.confirm(t("animals.deleteConfirm"))) {
      try {
        await animalService.deleteAnimal(id);
        setAnimals((prev) => prev.filter((animal) => animal.id !== id));
        toast.success(t("common.success"));
      } catch (error) {
        handleApiError(error, t);
      }
    }
  };

  return {
    hasRole,
    t,
    animals,
    filteredAnimals,
    loading: loading || searchLoading,
    showModal,
    editingAnimal,
    filters,
    sortBy,
    sortOrder,
    showFilters,
    sortOptions,
    register,
    handleSubmit,
    errors,
    setShowFilters,
    setSortBy,
    setSortOrder,
    openModal,
    closeModal,
    onSubmit,
    handleFilterChange,
    clearFilters,
    handleDelete,
  };
}
