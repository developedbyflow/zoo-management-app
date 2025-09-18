import { apiInterceptor } from "../../api/apiInterceptor";
import { USER_ROLES, type User, type CreateUserPayload } from "./userTypes";
import type { ErrorResponse } from "../../types/apiTypes";

export const userService = {
  async getUsers() {
    try {
      return await apiInterceptor.get<User[]>("users", "/users");
    } catch (error: unknown) {
      const apiError = error as ErrorResponse;
      console.error("Error fetching users:", apiError);
      if (
        apiError.status === 403 ||
        apiError.message?.includes("403") ||
        apiError.message?.includes("Forbidden")
      ) {
        throw new Error(
          "Access denied. You need ADMIN privileges to manage users."
        );
      }
      throw apiError;
    }
  },

  async getRoles() {
    try {
      return await apiInterceptor.get<{ id: number; name: string }[]>(
        "users",
        "/roles"
      );
    } catch (error) {
      console.error("Error fetching roles:", error);
      throw error;
    }
  },

  async createUser(data: CreateUserPayload) {
    try {
      return await apiInterceptor.post<User>("users", "/users", data);
    } catch (error) {
      console.error("Error creating user:", error);
      throw error;
    }
  },

  async updateUser(id: string, data: Partial<CreateUserPayload>) {
    try {
      const payload = { ...data, id };
      return await apiInterceptor.put<User>("users", "/users", payload);
    } catch (error) {
      console.error("Error updating user:", error);
      throw error;
    }
  },

  async deleteUser(id: string) {
    try {
      return await apiInterceptor.delete<void>("users", `/users/${id}`);
    } catch (error) {
      console.error("Error deleting user:", error);
      throw error;
    }
  },

  filterUsers(users: User[], filters: { search: string; role: string }) {
    return users.filter((user) => {
      // Exclude non-authenticated roles (must be EMPLOYEE, MANAGER, or ADMIN)
      if (
        ![USER_ROLES.EMPLOYEE, USER_ROLES.MANAGER, USER_ROLES.ADMIN].includes(
          user.role.name
        )
      ) {
        return false;
      }

      if (filters.search) {
        const searchTerm = filters.search.toLowerCase().trim();
        const matchesSearch =
          user.username.toLowerCase().includes(searchTerm) ||
          user.email.toLowerCase().includes(searchTerm);

        if (!matchesSearch) return false;
      }

      if (filters.role && user.role.name !== filters.role) {
        return false;
      }

      return true;
    });
  },
};
