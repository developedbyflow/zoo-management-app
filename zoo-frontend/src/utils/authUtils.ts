import { USER_ROLES } from "../features/users/userTypes";

/**
 * Check if user has any of the specified roles
 */
export const hasAnyRole = (
  hasRole: (role: string) => boolean,
  roles: string[]
): boolean => {
  return roles.some((role) => hasRole(role));
};

/**
 * Check if user has employee-level access (Employee, Manager, or Admin)
 */
export const hasEmployeeAccess = (
  hasRole: (role: string) => boolean
): boolean => {
  return hasAnyRole(hasRole, [
    USER_ROLES.EMPLOYEE,
    USER_ROLES.MANAGER,
    USER_ROLES.ADMIN,
  ]);
};

/**
 * Check if user has manager-level access (Manager or Admin)
 */
export const hasManagerAccess = (
  hasRole: (role: string) => boolean
): boolean => {
  return hasAnyRole(hasRole, [USER_ROLES.MANAGER, USER_ROLES.ADMIN]);
};

/**
 * Check if user has admin access
 */
export const hasAdminAccess = (hasRole: (role: string) => boolean): boolean => {
  return hasRole(USER_ROLES.ADMIN);
};
