import { Search, Filter, ChevronDown, ArrowUpDown } from "lucide-react";
import type { SearchFilterProps } from "./searchFilterTypes";

export const SearchFilter = ({
  searchValue,
  onSearchChange,
  searchPlaceholder,
  showFilters = false,
  onToggleFilters,
  filterToggleLabel = "Advanced Filters",
  sortBy,
  sortOrder = "asc",
  sortOptions = [],
  onSortByChange,
  onSortOrderChange,
  sortByLabel = "Sort by",
  ascendingLabel = "Ascending",
  descendingLabel = "Descending",
  children,
}: SearchFilterProps) => {
  return (
    <div className="bg-white rounded-lg shadow p-4 sm:p-6">
      <div className="space-y-4">
        {/* Search Bar */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
          <input
            type="text"
            placeholder={searchPlaceholder}
            value={searchValue}
            onChange={(e) => onSearchChange(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
          />
        </div>

        {/* Filter Toggle and Sort Controls */}
        {(onToggleFilters || sortOptions.length > 0) && (
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            {onToggleFilters && (
              <button
                onClick={onToggleFilters}
                className="flex items-center space-x-2 text-gray-600 hover:text-gray-900"
              >
                <Filter className="h-4 w-4" />
                <span>{filterToggleLabel}</span>
                <ChevronDown
                  className={`h-4 w-4 transform transition-transform ${
                    showFilters ? "rotate-180" : ""
                  }`}
                />
              </button>
            )}

            {sortOptions.length > 0 && onSortByChange && (
              <div className="flex items-center space-x-4">
                <div className="flex items-center space-x-2">
                  <ArrowUpDown className="h-4 w-4 text-gray-400" />
                  <span className="text-sm text-gray-600">{sortByLabel}</span>
                  <select
                    value={sortBy}
                    onChange={(e) => onSortByChange(e.target.value)}
                    className="border border-gray-300 rounded-md px-3 py-1 text-sm focus:ring-blue-500 focus:border-blue-500"
                  >
                    {sortOptions.map((option) => (
                      <option key={option.value} value={option.value}>
                        {option.label}
                      </option>
                    ))}
                  </select>
                  {onSortOrderChange && (
                    <button
                      onClick={onSortOrderChange}
                      className="text-gray-600 hover:text-gray-900 p-1 rounded hover:bg-gray-100"
                      title={
                        sortOrder === "asc" ? ascendingLabel : descendingLabel
                      }
                    >
                      {sortOrder === "asc" ? "↑" : "↓"}
                    </button>
                  )}
                </div>
              </div>
            )}
          </div>
        )}

        {/* Filter Content */}
        {showFilters && children && (
          <div className="pt-4 border-t">{children}</div>
        )}
      </div>
    </div>
  );
};
