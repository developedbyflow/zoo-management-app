import { useState } from "react";
import toast from "react-hot-toast";

import { exportService } from "./exportService";
import type { ExportFormat } from "./exportTypes";
import type { LoadingStates } from "../../types/componentTypes";
import { hasAdminAccess } from "../../utils/authUtils";
import { useLanguageContext } from "../../contexts/LanguageContext/LanguageContext";
import { useAuthContext } from "../../contexts/AuthContext/AuthContext";

export function useExport() {
  const { t } = useLanguageContext();
  const { hasRole } = useAuthContext();
  const [loading, setLoading] = useState<LoadingStates>({});

  const exportFormats = [
    { value: "csv", label: t("exports.csv"), icon: "📊" },
    { value: "json", label: t("exports.json"), icon: "🔧" },
    { value: "xml", label: t("exports.xml"), icon: "📄" },
    { value: "doc", label: t("exports.doc"), icon: "📝" },
  ];

  const allExportTypes = [
    {
      id: "animals",
      title: t("exports.exportAnimals"),
      description: t("exports.exportAnimalsDesc"),
      icon: "Database",
      color: "bg-blue-500",
      supportedFormats: ["csv", "json", "xml", "doc"],
    },
    {
      id: "users",
      title: t("exports.exportUsers"),
      description: t("exports.exportUsersDesc"),
      icon: "Users",
      color: "bg-green-500",
      supportedFormats: ["csv"],
    },
  ];

  // Filter export types based on user role
  const exportTypes = allExportTypes.filter((exportType) => {
    // Hide users export if user is NOT ADMIN
    if (exportType.id === "users" && !hasAdminAccess(hasRole)) {
      return false;
    }
    return true;
  });

  const handleExport = async (type: string, format: ExportFormat) => {
    const loadingKey = `${type}-${format}`;
    setLoading((prev) => ({ ...prev, [loadingKey]: true }));

    try {
      let blob: Blob | undefined;
      let filename: string;

      if (type === "animals") {
        blob = await exportService.exportAnimals(format);
        filename = exportService.generateFilename("animals", format);
      } else if (type === "users") {
        blob = await exportService.exportUsers(format);
        filename = exportService.generateFilename("users", format);
      } else {
        throw new Error("Unknown export type");
      }

      if (blob) {
        exportService.downloadBlob(blob, filename);
        toast.success(t("exports.exportSuccess"));
      } else {
        toast.error(t("common.error"));
      }
    } catch (error) {
      console.error("Export error:", error);
      toast.error(t("common.error"));
    } finally {
      setLoading((prev) => ({ ...prev, [loadingKey]: false }));
    }
  };

  return {
    t,
    loading,
    exportFormats,
    exportTypes,
    handleExport,
  };
}
