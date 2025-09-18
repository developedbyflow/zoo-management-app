import { apiInterceptor } from "../../api/apiInterceptor";
import type { ExportFormat } from "../export/exportTypes";


export const exportService = {
  async exportAnimals(format: ExportFormat) {
    return apiInterceptor.request<Blob>("export", `/export/animals/${format}`, {
      method: "GET",
      headers: { Accept: exportService.getMimeType(format) },
      credentials: "include",
    });
  },

  async exportUsers(format: ExportFormat) {
    return apiInterceptor.request<Blob>("export", `/export/users`, {
      method: "GET",
      headers: { Accept: exportService.getMimeType(format) },
      credentials: "include",
    });
  },

  downloadBlob(blob: Blob, filename: string): void {
    const url = window.URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    window.URL.revokeObjectURL(url);
  },

  getMimeType(format: ExportFormat): string {
    switch (format) {
      case "csv":
        return "text/csv";
      case "json":
        return "application/json";
      case "xml":
        return "application/xml";
      case "doc":
        return "application/vnd.openxmlformats-officedocument.wordprocessingml.document"; // ✅ Fixed
      default:
        return "application/octet-stream";
    }
  },

  getFileExtension(format: ExportFormat): string {
    switch (format) {
      case "csv":
        return "csv";
      case "json":
        return "json";
      case "xml":
        return "xml";
      case "doc":
        return "doc";
      default:
        return "dat";
    }
  },

  generateFilename(type: string, format: ExportFormat): string {
    const timestamp = new Date().toISOString().replace(/[:.]/g, "-");
    return `${type}_${timestamp}.${exportService.getFileExtension(format)}`;
  },
};
