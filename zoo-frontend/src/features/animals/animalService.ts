import { apiInterceptor } from "../../api/apiInterceptor";
import type { Animal } from "./animalTypes";

export const animalService = {
  async getAnimals() {
    try {
      return await apiInterceptor.get<Animal[]>("animals", "/animals");
    } catch (error) {
      console.error("Error fetching animals:", error);
      throw error;
    }
  },

  async searchAnimals(params: { species?: string; category?: string }) {
    try {
      // Build query parameters
      const queryParams = new URLSearchParams();

      if (params.species?.trim()) {
        queryParams.append("species", params.species.trim());
      }

      if (params.category?.trim()) {
        queryParams.append("category", params.category.trim());
      }

      // If no search params, return all animals
      if (queryParams.toString() === "") {
        return await this.getAnimals();
      }

      // Use the new combined search endpoint that handles all cases
      const endpoint = `/animals/search?${queryParams.toString()}`;
      const results = await apiInterceptor.get<Animal[]>("animals", endpoint);

      return results || [];
    } catch (error) {
      console.error("Error searching animals:", error);
      throw error;
    }
  },

  async filterByCategory(category: string) {
    try {
      if (!category?.trim()) {
        return await this.getAnimals();
      }

      const endpoint = `/animals/filter?category=${encodeURIComponent(
        category.trim()
      )}`;
      const results = await apiInterceptor.get<Animal[]>("animals", endpoint);

      return results || [];
    } catch (error) {
      console.error("Error filtering animals by category:", error);
      throw error;
    }
  },

  async createAnimal(data: Omit<Animal, 'id'>) {
    try {
      return await apiInterceptor.post<Animal>("animals", "/animals", data);
    } catch (error) {
      console.error("Error creating animal:", error);
      throw error;
    }
  },

  async updateAnimal(id: number, data: Partial<Animal>) {
    try {
      const payload = { ...data, id };
      return await apiInterceptor.put<Animal>("animals", "/animals", payload);
    } catch (error) {
      console.error("Error updating animal:", error);
      throw error;
    }
  },

  async deleteAnimal(id: number) {
    try {
      return await apiInterceptor.delete<void>("animals", `/animals/${id}`);
    } catch (error) {
      console.error("Error deleting animal:", error);
      throw error;
    }
  },
};