import type { User } from "../../features/users/userTypes";

export type AuthContextType = {
  user: User | null;
  token: string | null;
  loading: boolean;
  login: (
    username: string,
    password: string
  ) => Promise<{ success: boolean; error?: string }>;
  logout: () => void;
  hasRole: (requiredRole: string) => boolean;
  isAuthenticated: boolean;
};
