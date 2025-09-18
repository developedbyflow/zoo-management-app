import { Database, Microscope, Download, Users } from "lucide-react";

import { USER_ROLES } from "../../features/users/userTypes";
import type { NavigationItem } from "./sidebarTypes";
import { useAuthContext } from "../../contexts/AuthContext/AuthContext";
import { useLanguageContext } from "../../contexts/LanguageContext/LanguageContext";

export function useSidebar() {
  const { user } = useAuthContext();
  const { t } = useLanguageContext();

  const navigationItems: NavigationItem[] = [
    {
      title: t("nav.animals"),
      url: "/animals",
      icon: Database,
      requiredRoles: null,
    },
    {
      title: t("nav.specimens"),
      url: "/specimens",
      icon: Microscope,
      requiredRoles: [
        USER_ROLES.EMPLOYEE,
        USER_ROLES.MANAGER,
        USER_ROLES.ADMIN,
      ],
    },
    {
      title: t("nav.exports"),
      url: "/exports",
      icon: Download,
      requiredRoles: [USER_ROLES.MANAGER, USER_ROLES.ADMIN],
    },
    {
      title: t("nav.users"),
      url: "/users",
      icon: Users,
      requiredRoles: [USER_ROLES.ADMIN],
    },
  ];

  // Helper to check if user has at least one of the allowed roles
  const hasAnyRole = (roles: string[] | null) => {
    // If no roles required or user not logged in
    if (!roles) return true;
    if (!user) return false;

    // Check if user's role matches any of the required roles
    return roles.some((role) => role === user.role.name);
  };

  const filteredItems = navigationItems.filter((item) =>
    hasAnyRole(item.requiredRoles)
  );

  return { user, filteredItems, t };
}
