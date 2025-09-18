import { LogOut, ChevronDown, LogIn, Menu, X } from "lucide-react";
import { useHeader } from "./useHeader";
import { useNavigate } from "react-router-dom";
import { useState } from "react";

import type { HeaderProps } from "./headerTypes";
import { useAuthContext } from "../../contexts/AuthContext/AuthContext";

const Header: React.FC<HeaderProps> = ({
  toggleMobileMenu,
  isMobileMenuOpen,
}) => {
  const {
    t,
    currentLanguage,
    supportedLanguages,
    languageDropdownOpen,
    toggleLanguageDropdown,
    closeLanguageDropdown,
    handleLanguageChange,
  } = useHeader();
  const { logout, isAuthenticated, user } = useAuthContext();

  const navigate = useNavigate();
  const [userDropdownOpen, setUserDropdownOpen] = useState(false);

  const handleLogin = () => {
    setUserDropdownOpen(false);
    navigate("/login");
  };

  const handleLogout = () => {
    setUserDropdownOpen(false);
    logout();
    navigate("/");
  };

  return (
    <header className="bg-white shadow-sm border-b border-gray-200 h-16 fixed w-full top-0 z-50">
      <div className="flex items-center justify-between h-full px-4 sm:px-6">
        <div className="flex items-center space-x-4">
          {/* Mobile Menu Button */}
          {toggleMobileMenu && (
            <button
              onClick={toggleMobileMenu}
              className="md:hidden p-2 rounded-md text-gray-600 hover:text-gray-900 hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500"
              aria-label="Toggle mobile menu"
            >
              {isMobileMenuOpen ? (
                <X className="h-6 w-6" />
              ) : (
                <Menu className="h-6 w-6" />
              )}
            </button>
          )}
          <h1 className="text-lg sm:text-xl font-bold text-gray-900">
            🦁 {t("auth.loginTitle")}
          </h1>
        </div>

        <div className="flex items-center space-x-2 sm:space-x-4">
          {/* Language Selector */}
          <div className="relative">
            <button
              onClick={toggleLanguageDropdown}
              className="flex items-center space-x-1 sm:space-x-2 px-2 sm:px-3 py-2 text-sm font-medium text-gray-700 hover:text-gray-900 hover:bg-gray-50 rounded-md transition-colors"
            >
              <span>
                {
                  supportedLanguages.find(
                    (lang: { code: string; flag: string }) =>
                      lang.code === currentLanguage
                  )?.flag
                }
              </span>
              <ChevronDown className="h-4 w-4" />
            </button>

            {languageDropdownOpen && (
              <div className="absolute right-0 mt-2 w-40 sm:w-48 bg-white rounded-md shadow-lg border border-gray-200 py-1 z-50">
                {supportedLanguages.map(
                  (language: { code: string; name: string; flag: string }) => (
                    <button
                      key={language.code}
                      onClick={() => handleLanguageChange(language.code)}
                      className={`w-full text-left px-3 sm:px-4 py-2 text-sm hover:bg-gray-50 flex items-center space-x-2 ${
                        currentLanguage === language.code
                          ? "bg-blue-50 text-blue-700"
                          : "text-gray-700"
                      }`}
                    >
                      <span>{language.flag}</span>
                      <span className="hidden sm:inline">{language.name}</span>
                    </button>
                  )
                )}
              </div>
            )}
          </div>

          {/* User Dropdown */}
          <div className="relative">
            <button
              onClick={() => setUserDropdownOpen((open) => !open)}
              className="flex items-center space-x-1 sm:space-x-2 px-2 sm:px-3 py-2 text-sm font-medium text-gray-700 hover:text-gray-900 hover:bg-gray-50 rounded-md transition-colors"
            >
              <span className="hidden sm:inline">
                {isAuthenticated && user
                  ? typeof user.role === "string"
                    ? user.role
                    : user.role.name
                  : t("common.visitor").toUpperCase()}
              </span>
              <span className="sm:hidden">
                {isAuthenticated && user
                  ? typeof user.role === "string"
                    ? user.role
                    : user.role.name
                  : t("common.visitor").toUpperCase()}
              </span>
              <ChevronDown className="h-4 w-4" />
            </button>
            {userDropdownOpen && (
              <div className="absolute right-0 mt-2 w-36 sm:w-40 bg-white rounded-md shadow-lg border border-gray-200 py-1 z-50">
                <button
                  onClick={handleLogin}
                  className="w-full text-left px-3 sm:px-4 py-2 text-sm hover:bg-gray-50 flex items-center space-x-2 text-gray-700"
                >
                  <LogIn className="h-4 w-4" />
                  <span>{t("auth.login")}</span>
                </button>
                <button
                  onClick={handleLogout}
                  className="w-full text-left px-3 sm:px-4 py-2 text-sm hover:bg-gray-50 flex items-center space-x-2 text-gray-700"
                >
                  <LogOut className="h-4 w-4" />
                  <span>{t("auth.logout")}</span>
                </button>
              </div>
            )}
            {/* Close dropdown when clicking outside */}
            {userDropdownOpen && (
              <div
                className="fixed inset-0 z-40"
                onClick={() => setUserDropdownOpen(false)}
              />
            )}
          </div>
        </div>
      </div>

      {/* Close language dropdown when clicking outside */}
      {languageDropdownOpen && (
        <div className="fixed inset-0 z-40" onClick={closeLanguageDropdown} />
      )}
    </header>
  );
};

export default Header;
