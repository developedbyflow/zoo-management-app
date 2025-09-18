export interface ActionButtonsProps {
  onEdit?: () => void;
  onDelete?: () => void;
  editTooltip?: string;
  deleteTooltip?: string;
  showEdit?: boolean;
  showDelete?: boolean;
  variant?: "desktop" | "mobile";
}