import type { ReactNode } from "react";

export interface SortOption {
  value: string;
  label: string;
}

export interface SearchFilterProps {
  searchValue: string;
  onSearchChange: (value: string) => void;
  searchPlaceholder: string;
  showFilters?: boolean;
  onToggleFilters?: () => void;
  filterToggleLabel?: string;
  sortBy?: string;
  sortOrder?: "asc" | "desc";
  sortOptions?: SortOption[];
  onSortByChange?: (value: string) => void;
  onSortOrderChange?: () => void;
  sortByLabel?: string;
  ascendingLabel?: string;
  descendingLabel?: string;
  children?: ReactNode;
}