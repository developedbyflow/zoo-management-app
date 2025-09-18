import { Eye, EyeOff, ArrowLeft } from "lucide-react";
import { Navigate } from "react-router-dom";
import { useLogin } from "../login/useLogin";

const Login = () => {
  const {
    showPassword,
    isLoading,
    isAuthenticated,
    t,
    currentLanguage,
    changeLanguage,
    supportedLanguages,
    register,
    handleSubmit,
    errors,
    onSubmit,
    togglePassword,
    navigate,
  } = useLogin();

  if (isAuthenticated) {
    return <Navigate to="/" replace />;
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100 py-6 sm:py-12 px-3 sm:px-6 lg:px-8">
      <div className="max-w-md w-full space-y-6 sm:space-y-8">
        {/* Top Bar: Language Selector & Back Link inline */}
        <div className="flex justify-between items-center mb-4">
          {/* Back Link */}
          <button
            type="button"
            onClick={() => navigate(-1)}
            className="flex items-center text-blue-600 hover:underline text-sm"
          >
            <ArrowLeft className="h-4 w-4 mr-1" />
            {t("common.back") || "Back"}
          </button>
          {/* Language Selector */}
          <div className="flex space-x-1 sm:space-x-2">
            {supportedLanguages.map(
              (language: { code: string; name: string; flag: string }) => (
                <button
                  key={language.code}
                  onClick={() => changeLanguage(language.code)}
                  className={`px-2 sm:px-3 py-1 rounded-md text-xs sm:text-sm font-medium transition-colors ${
                    currentLanguage === language.code
                      ? "bg-blue-100 text-blue-700"
                      : "text-gray-600 hover:text-gray-900 hover:bg-white"
                  }`}
                >
                  <span className="sm:hidden">{language.flag}</span>
                  <span className="hidden sm:inline">
                    {language.flag} {language.name}
                  </span>
                </button>
              )
            )}
          </div>
        </div>

        {/* Login Form */}
        <div className="bg-white rounded-lg shadow-lg p-6 sm:p-8">
          <div className="text-center">
            <div className="text-4xl sm:text-6xl mb-4">🦁</div>
            <h2 className="text-xl sm:text-2xl font-extrabold text-gray-900">
              {t("auth.loginTitle")}
            </h2>
            <p className="mt-2 text-sm text-gray-600">
              {t("auth.loginSubtitle")}
            </p>
          </div>
          <form
            className="mt-6 sm:mt-8 space-y-4 sm:space-y-6"
            onSubmit={handleSubmit(onSubmit)}
          >
            {/* Username field */}
            <div className="space-y-4">
              <div>
                <label
                  htmlFor="username"
                  className="block text-sm font-medium text-gray-700"
                >
                  {t("auth.username")}
                </label>
                <input
                  {...register("username", {
                    required: t("validation.usernameRequired"),
                  })}
                  type="text"
                  className="mt-1 appearance-none relative block w-full px-3 py-2 sm:py-2.5 border border-gray-300 placeholder-gray-500 text-gray-900 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500 focus:z-10 text-base sm:text-sm"
                  placeholder={t("auth.username")}
                />
                {errors.username && (
                  <p className="mt-1 text-sm text-red-600">
                    {errors.username.message}
                  </p>
                )}
              </div>

              {/* Password field */}
              <div className="relative">
                {/* ...password input JSX... */}
                <label
                  htmlFor="password"
                  className="block text-sm font-medium text-gray-700"
                >
                  {t("auth.password")}
                </label>
                <div className="mt-1 relative">
                  <input
                    {...register("password", {
                      required: t("validation.passwordRequired"),
                    })}
                    type={showPassword ? "text" : "password"}
                    className="appearance-none relative block w-full px-3 py-2 sm:py-2.5 pr-10 border border-gray-300 placeholder-gray-500 text-gray-900 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500 text-base sm:text-sm"
                    placeholder={t("auth.password")}
                  />
                  <button
                    type="button"
                    className="absolute inset-y-0 right-0 pr-3 flex items-center z-10 cursor-pointer"
                    onClick={togglePassword}
                    onMouseDown={(e) => e.preventDefault()}
                  >
                    {showPassword ? (
                      <EyeOff className="h-4 w-4 text-gray-400 hover:text-gray-600 transition-colors" />
                    ) : (
                      <Eye className="h-4 w-4 text-gray-400 hover:text-gray-600 transition-colors" />
                    )}
                  </button>
                </div>
                {errors.password && (
                  <p className="mt-1 text-sm text-red-600">
                    {errors.password.message}
                  </p>
                )}
              </div>
            </div>

            {/* Submit Button */}
            <div>
              <button
                type="submit"
                disabled={isLoading}
                className="group relative w-full flex justify-center py-2.5 sm:py-2 px-4 border border-transparent text-base sm:text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                {isLoading ? (
                  <div className="flex items-center">
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                    {t("common.loading")}
                  </div>
                ) : (
                  t("auth.login")
                )}
              </button>
            </div>

            {/* Demo Credentials */}
            <div className="mt-4 sm:mt-6 bg-gray-50 rounded-md p-3 sm:p-4">
              <h3 className="text-sm font-medium text-gray-900 mb-2">
                {t("auth.demoCredentials")}
              </h3>
              <div className="text-xs text-gray-600 space-y-1">
                <div>{t("auth.employeeDemo")}</div>
                <div>{t("auth.managerDemo")}</div>
                <div>{t("auth.adminDemo")}</div>
              </div>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Login;
