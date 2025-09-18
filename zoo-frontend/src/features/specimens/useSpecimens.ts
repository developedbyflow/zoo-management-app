import toast from "react-hot-toast";
import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";

import type { Animal } from "../animals/animalTypes";
import type { Specimen, CreateSpecimenData } from "./specimenTypes";
import { animalService } from "../animals/animalService";
import { hasEmployeeAccess } from "../../utils/authUtils";
import { useAuthContext } from "../../contexts/AuthContext/AuthContext";
import { useLanguageContext } from "../../contexts/LanguageContext/LanguageContext";
import { filterSpecimens, specimenService } from "./specimenService";

export function useSpecimens() {
  const { hasRole } = useAuthContext();
  const { t } = useLanguageContext();
  const [specimens, setSpecimens] = useState<Specimen[]>([]);
  const [animals, setAnimals] = useState<Animal[]>([]);
  const [filteredSpecimens, setFilteredSpecimens] = useState<Specimen[]>([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingSpecimen, setEditingSpecimen] = useState<Specimen | null>(null);
  const [searchTerm, setSearchTerm] = useState("");

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<CreateSpecimenData>();

  useEffect(() => {
    fetchData();
  }, []);

  useEffect(() => {
    const filtered = filterSpecimens(specimens, { search: searchTerm });
    setFilteredSpecimens(filtered);
  }, [specimens, searchTerm]);

  const fetchData = async () => {
    try {
      setLoading(true);
      const [specimensData, animalsData] = await Promise.allSettled([
        specimenService.getSpecimens(),
        animalService.getAnimals(),
      ]);
      if (specimensData.status === "fulfilled") {
        setSpecimens(specimensData.value || []);
      }

      if (animalsData.status === "fulfilled") {
        setAnimals(animalsData.value || []);
      }
    } catch (error) {
      console.error("Error fetching data:", error);
      toast.error(t("common.error"));
    } finally {
      setLoading(false);
    }
  };

  const openModal = (specimen: Specimen | null) => {
    if (!hasEmployeeAccess(hasRole)) {
      return;
    }

    setEditingSpecimen(specimen ?? null);
    if (specimen) {
      reset(specimen);
    } else {
      reset({
        name: "",
        age: 0,
        weight: 0,
        location: "",
        animalId: 0,
      });
    }
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
    setEditingSpecimen(null);
    reset();
  };

  const onSubmit = async (data: CreateSpecimenData) => {
    if (!hasEmployeeAccess(hasRole)) {
      toast.error("Unauthorized action");
      return;
    }

    try {
      if (editingSpecimen) {
        const updated = await specimenService.updateSpecimen(
          editingSpecimen.id,
          data
        );
        setSpecimens((prev) =>
          prev.map((specimen) =>
            specimen.id === editingSpecimen.id ? updated : specimen
          )
        );
        toast.success(t("common.success"));
      } else {
        const created = await specimenService.createSpecimen(data);
        setSpecimens((prev) => [...prev, { ...created }]);
        toast.success(t("common.success"));
      }
      closeModal();
    } catch (error) {
      console.error("Error saving specimen:", error);
      toast.error(t("common.error"));
    }
  };

  const handleDelete = async (id: number) => {
    if (window.confirm("Are you sure you want to delete this specimen?")) {
      try {
        await specimenService.deleteSpecimen(id);
        setSpecimens((prev) => prev.filter((specimen) => specimen.id !== id));
        toast.success(t("common.success"));
      } catch (error) {
        console.error("Error deleting specimen:", error);
        toast.error(t("common.error"));
      }
    }
  };

  const getAnimalSpecies = (animalId: number) => {
    const animal = animals.find((a) => a.id === animalId);
    return animal ? animal.species : "Unknown";
  };

  return {
    t,
    specimens,
    animals,
    filteredSpecimens,
    loading,
    showModal,
    editingSpecimen,
    searchTerm,
    register,
    handleSubmit,
    errors,
    setSearchTerm,
    openModal,
    closeModal,
    onSubmit,
    handleDelete,
    getAnimalSpecies,
  };
}
