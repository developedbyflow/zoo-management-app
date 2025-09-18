import toast from "react-hot-toast";
import type { TFunction } from "i18next";

/**
 * Standard error messages for consistent UI
 */
export const ERROR_MESSAGES = {
  UNAUTHORIZED: "common.unauthorized",
  NETWORK_ERROR: "common.networkError", 
  GENERIC_ERROR: "common.error",
  FORBIDDEN: "common.forbidden",
  NOT_FOUND: "common.notFound",
} as const;

/**
 * Handle API errors with consistent messaging
 */
export const handleApiError = (
  error: unknown,
  t: TFunction,
  customMessage?: string
): void => {
  console.error("API Error:", error);
  
  if (customMessage) {
    toast.error(t(customMessage));
    return;
  }

  // Check for specific error types
  if (error instanceof Error) {
    if (error.message.includes("403") || error.message.includes("Forbidden")) {
      toast.error(t(ERROR_MESSAGES.FORBIDDEN));
      return;
    }
    
    if (error.message.includes("401") || error.message.includes("Unauthorized")) {
      toast.error(t(ERROR_MESSAGES.UNAUTHORIZED));
      return;
    }
    
    if (error.message.includes("404") || error.message.includes("Not Found")) {
      toast.error(t(ERROR_MESSAGES.NOT_FOUND));
      return;
    }
    
    if (error.message.includes("Network") || error.message.includes("fetch")) {
      toast.error(t(ERROR_MESSAGES.NETWORK_ERROR));
      return;
    }
  }
  
  // Fallback to generic error
  toast.error(t(ERROR_MESSAGES.GENERIC_ERROR));
};

/**
 * Handle unauthorized action with consistent messaging
 */
export const handleUnauthorizedAction = (t: TFunction): void => {
  toast.error(t(ERROR_MESSAGES.UNAUTHORIZED));
};