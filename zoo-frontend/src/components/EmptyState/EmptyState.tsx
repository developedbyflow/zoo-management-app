import type { EmptyStateProps } from "./emptyStateTypes";

export const EmptyState = ({
  icon,
  title,
  description,
  action,
  children,
}: EmptyStateProps) => {
  return (
    <div className="text-center py-12">
      <div className="text-6xl mb-4">{icon}</div>
      <h3 className="text-lg font-medium text-gray-900 mb-2">{title}</h3>
      <p className="text-gray-500 mb-4">{description}</p>
      {action && (
        <button
          onClick={action.onClick}
          className="text-blue-600 hover:text-blue-700 font-medium"
        >
          {action.label}
        </button>
      )}
      {children}
    </div>
  );
};
