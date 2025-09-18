import type { LucideIcon } from "lucide-react";

export interface SidebarProps {
  isMobileMenuOpen?: boolean;
  closeMobileMenu?: () => void;
}

export interface NavigationItem {
  title: string;
  url: string;
  icon: LucideIcon;
  requiredRoles: string[] | null;
}