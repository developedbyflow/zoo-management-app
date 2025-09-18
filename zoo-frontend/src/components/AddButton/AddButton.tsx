import { Plus } from "lucide-react";
import type { AddButtonProps } from "./addButtonTypes";

export const AddButton = ({
  label,
  loading = false,
  disabled,
  onClick,
  className = "",
  ...props
}: AddButtonProps) => {
  return (
    <button
      onClick={onClick}
      disabled={disabled || loading}
      className={`bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 flex items-center justify-center space-x-2 disabled:opacity-50 disabled:cursor-not-allowed w-full sm:w-auto ${className}`}
      {...props}
    >
      <Plus className="h-4 w-4" />
      <span>{label}</span>
    </button>
  );
};
