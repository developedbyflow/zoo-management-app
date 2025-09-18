export interface ProtectedRouteProps {
  children: React.ReactNode;
  requiredRole?: string[];
}