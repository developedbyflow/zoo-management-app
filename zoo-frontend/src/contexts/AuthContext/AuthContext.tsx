import { createContext, useContext, useState, useEffect, type ReactNode } from "react";
import type { ErrorResponse } from "react-router-dom";
import { apiInterceptor } from "../../api/apiInterceptor";
import type { User } from "../../features/users/userTypes";
import type { AuthContextType } from "./authContextTypes";

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [token, setToken] = useState<string | null>(
    localStorage.getItem("userToken")
  );
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const initializeAuth = async () => {
      if (token) {
        try {
          // Split JWT and decode only the payload (middle part)
          const decoded = JSON.parse(atob(token.split(".")[1]));

          // Check if token is expired
          if (decoded.exp * 1000 < Date.now()) {
            console.log("Token expired, logging out");
            logout();
            return;
          }

          // Set user from token
          const userData: User = {
            id: decoded.sub,
            username: decoded.username,
            role: typeof decoded.role === "string" 
              ? { id: 0, name: decoded.role }
              : decoded.role,
            email: decoded.email,
          };

          setUser(userData);
          apiInterceptor.setAuthToken(token);
          console.log("User authenticated from token:", userData);
        } catch (error) {
          console.error("Invalid token:", error);
          logout();
        }
      }
      setLoading(false);
    };

    initializeAuth();
  }, [token]);

  const login = async (username: string, password: string): Promise<{ success: boolean; error?: string }> => {
    setLoading(true);
    try {
      console.log("Attempting login for:", username);
      
      const response = await apiInterceptor.post("users", "/auth/login", {
        username,
        password,
      });
      
      const { token: newToken } = response as { token: string };

      localStorage.setItem("userToken", newToken);
      setToken(newToken);
      
      console.log("Login successful");
      return { success: true };
    } catch (error: unknown) {
      console.error("Login failed:", error);
      const apiError = error as ErrorResponse;
      return { 
        success: false, 
        error: (apiError.statusText as string) || "Login failed" 
      };
    } finally {
      setLoading(false);
    }
  };

  const logout = () => {
    console.log("Logging out user");
    localStorage.removeItem("userToken");
    setToken(null);
    setUser(null);
    apiInterceptor.setAuthToken(null);
  };

  const hasRole = (requiredRole: string): boolean => {
    if (!user) {
      console.log("No user, access denied");
      return false;
    }

    const roles: Record<string, number> = {
      EMPLOYEE: 1,
      MANAGER: 2,
      ADMIN: 3,
    };

    const userRoleLevel = roles[user.role.name];
    const requiredRoleLevel = roles[requiredRole];

    console.log("Role check:", {
      user: user.username,
      userRole: user.role.name,
      userRoleLevel,
      requiredRole,
      requiredRoleLevel,
      hasAccess: userRoleLevel >= requiredRoleLevel
    });

    return userRoleLevel >= requiredRoleLevel;
  };

  const value: AuthContextType = {
    user,
    token,
    loading,
    login,
    logout,
    hasRole,
    isAuthenticated: !!user,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuthContext = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuthContext must be used within an AuthProvider");
  }
  return context;
};
