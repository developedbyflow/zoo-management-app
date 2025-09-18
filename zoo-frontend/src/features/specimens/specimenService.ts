import { apiInterceptor } from "../../api/apiInterceptor";
import type { Specimen, CreateSpecimenData } from "./specimenTypes";

export const specimenService = {
  async getSpecimens() {
    try {
      return await apiInterceptor.get<Specimen[]>("specimens", "/specimens");
    } catch (error) {
      console.error("Error fetching specimens:", error);
      throw error;
    }
  },

  async createSpecimen(data: CreateSpecimenData) {
    try {
      return await apiInterceptor.post<Specimen>("specimens", "/specimens", data);
    } catch (error) {
      console.error("Error creating specimen:", error);
      throw error;
    }
  },

  async updateSpecimen(id: number, data: Partial<CreateSpecimenData>) {
    try {
      const payload = { ...data };
      return await apiInterceptor.put<Specimen>(
        "specimens",
        `/specimens/${id}`,
        payload
      );
    } catch (error) {
      console.error("Error updating specimen:", error);
      throw error;
    }
  },

  async deleteSpecimen(id: number) {
    try {
      return await apiInterceptor.delete<void>("specimens", `/specimens/${id}`);
    } catch (error) {
      console.error("Error deleting specimen:", error);
      throw error;
    }
  },
};

export function filterSpecimens(specimens: Specimen[], filters: { search: string }) {
  return specimens.filter((specimen) => {
    const matchesSearch =
      !filters.search ||
      specimen.name?.toLowerCase().includes(filters.search.toLowerCase()) ||
      specimen.location?.toLowerCase().includes(filters.search.toLowerCase());

    return matchesSearch;
  });
}
