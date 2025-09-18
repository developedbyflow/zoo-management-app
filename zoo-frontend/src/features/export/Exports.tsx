import { Download, Database, Users } from "lucide-react";
import type { ExportFormat } from "./exportTypes";
import { useExport } from "./useExport";

const iconMap = {
  Database,
  Users,
};

const Exports = () => {
  const { t, loading, exportFormats, exportTypes, handleExport } = useExport();

  return (
    <div className="space-y-4 sm:space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-xl sm:text-2xl font-bold text-gray-900">
          {t("exports.title")}
        </h1>
      </div>

      {/* Export Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
        {exportTypes.map((exportType) => {
          const Icon = iconMap[exportType.icon as keyof typeof iconMap];
          return (
            <div
              key={exportType.id}
              className="bg-white rounded-lg shadow-md p-4 sm:p-6 hover:shadow-lg transition-shadow"
            >
              {/* Card Header */}
              <div className="flex items-center mb-4 sm:mb-6">
                <div
                  className={`p-2 sm:p-3 rounded-lg ${exportType.color} text-white`}
                >
                  {Icon && <Icon className="h-5 w-5 sm:h-6 sm:w-6" />}
                </div>
                <div className="ml-3 sm:ml-4">
                  <h3 className="text-base sm:text-lg font-semibold text-gray-900">
                    {exportType.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-gray-500 mt-1">
                    {exportType.description}
                  </p>
                </div>
              </div>

              {/* Format Options */}
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h4 className="text-sm font-medium text-gray-700">
                    {t("common.availableFormats")}
                  </h4>
                </div>

                <div className="grid grid-cols-1 gap-3">
                  {exportFormats
                    .filter((format) =>
                      exportType.supportedFormats.includes(
                        format.value as ExportFormat
                      )
                    )
                    .map((format) => {
                      const loadingKey = `${exportType.id}-${format.value}`;
                      const isLoading = loading[loadingKey];

                      return (
                        <button
                          key={format.value}
                          onClick={() =>
                            handleExport(
                              exportType.id,
                              format.value as ExportFormat
                            )
                          }
                          disabled={isLoading}
                          className="flex items-center justify-between px-3 sm:px-4 py-2 sm:py-3 border border-gray-300 rounded-lg hover:bg-gray-50 hover:border-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 group w-full"
                        >
                          <div className="flex items-center space-x-2 sm:space-x-3">
                            <span className="text-base sm:text-lg">
                              {format.icon}
                            </span>
                            <span className="text-sm font-medium text-gray-700">
                              {format.label}
                            </span>
                          </div>

                          {isLoading ? (
                            <div className="animate-spin rounded-full h-4 w-4 border-2 border-blue-600 border-t-transparent"></div>
                          ) : (
                            <Download className="h-4 w-4 text-gray-400 group-hover:text-gray-600 transition-colors" />
                          )}
                        </button>
                      );
                    })}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Exports;
