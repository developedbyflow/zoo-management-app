import { Edit, Trash2 } from "lucide-react";
import type { ActionButtonsProps } from "./actionButtonsTypes";

export const ActionButtons = ({
  onEdit,
  onDelete,
  editTooltip = "Edit",
  deleteTooltip = "Delete",
  showEdit = true,
  showDelete = true,
  variant = "desktop",
}: ActionButtonsProps) => {
  const buttonClasses =
    variant === "mobile" ? "p-2 rounded-full" : "p-1 rounded";

  const containerClasses =
    variant === "mobile" ? "flex space-x-2 ml-3" : "flex justify-end space-x-2";

  return (
    <div className={containerClasses}>
      {showEdit && onEdit && (
        <button
          onClick={onEdit}
          className={`text-blue-600 hover:text-blue-900 hover:bg-blue-50 ${buttonClasses}`}
          title={editTooltip}
        >
          <Edit className="h-4 w-4" />
        </button>
      )}
      {showDelete && onDelete && (
        <button
          onClick={onDelete}
          className={`text-red-600 hover:text-red-900 hover:bg-red-50 ${buttonClasses}`}
          title={deleteTooltip}
        >
          <Trash2 className="h-4 w-4" />
        </button>
      )}
    </div>
  );
};
