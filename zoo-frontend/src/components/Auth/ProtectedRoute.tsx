import React from "react";
import { Navigate } from "react-router-dom";

import type { ProtectedRouteProps } from "./protectedRoutesTypes";
import { useAuthContext } from "../../contexts/AuthContext/AuthContext";
import { useLanguageContext } from "../../contexts/LanguageContext/LanguageContext";

const ProtectedRoute: React.FC<ProtectedRouteProps> = ({
  children,
  requiredRole,
}) => {
  const { user, hasRole, loading } = useAuthContext();
  const { t } = useLanguageContext();

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-96">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">{t("common.loading")}</p>
        </div>
      </div>
    );
  }

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  if (requiredRole && !requiredRole.some((role) => hasRole(role))) {
    return (
      <div className="flex items-center justify-center min-h-96">
        <div className="text-center">
          <div className="text-6xl mb-4">🚫</div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">
            {t("common.accessDenied")}
          </h2>
          <p className="text-gray-600">{t("common.noPermission")}</p>
        </div>
      </div>
    );
  }

  return children;
};

export default ProtectedRoute;
