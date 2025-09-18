export interface User {
  id: string;
  username: string;
  email: string;
  role: {
    id: number;
    name: string;
  };
}

export interface CreateUserData {
  username: string;
  email: string;
  password: string;
  role: string;
}

export interface CreateUserPayload {
  username: string;
  email: string;
  password: string;
  role: {
    id: number;
    name: string;
  };
}

export const USER_ROLES = {
  ADMIN: "ADMIN",
  EMPLOYEE: "EMPLOYEE",
  MANAGER: "MANAGER",
};
export type UserRole = keyof typeof USER_ROLES;