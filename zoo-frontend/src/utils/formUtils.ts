import type { FieldError } from "react-hook-form";

/**
 * Get error message from react-hook-form error object
 */
export const getErrorMessage = (error: FieldError | undefined): string => {
  if (!error) return "";
  return typeof error.message === "string" ? error.message : "";
};

/**
 * Common form input class names
 */
export const FORM_CLASSES = {
  input: "mt-1 block w-full border border-gray-300 rounded-md px-3 py-2 focus:ring-blue-500 focus:border-blue-500",
  select: "mt-1 block w-full border border-gray-300 rounded-md px-3 py-2 focus:ring-blue-500 focus:border-blue-500",
  textarea: "mt-1 block w-full border border-gray-300 rounded-md px-3 py-2 focus:ring-blue-500 focus:border-blue-500",
  label: "block text-sm font-medium text-gray-700",
  error: "mt-1 text-sm text-red-600",
  button: {
    primary: "px-4 py-2 bg-blue-600 text-white rounded-md text-sm font-medium hover:bg-blue-700",
    secondary: "px-4 py-2 border border-gray-300 rounded-md text-sm font-medium text-gray-700 hover:bg-gray-50",
  },
} as const;

/**
 * Standard form button props
 */
export interface FormButtonProps {
  type?: "button" | "submit" | "reset";
  variant?: "primary" | "secondary";
  onClick?: () => void;
  disabled?: boolean;
  children: React.ReactNode;
  className?: string;
}

/**
 * Form field error display component props
 */
export interface FormErrorProps {
  error: FieldError | undefined;
  className?: string;
}