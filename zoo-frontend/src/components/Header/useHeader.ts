import { useState } from "react";
import toast from "react-hot-toast";

import { useAuthContext } from "../../contexts/AuthContext/AuthContext";
import { useLanguageContext } from "../../contexts/LanguageContext/LanguageContext";


export function useHeader() {
  const { user, logout } = useAuthContext();
  const { t, currentLanguage, changeLanguage, supportedLanguages } =
    useLanguageContext();
  const [languageDropdownOpen, setLanguageDropdownOpen] = useState(false);

  const handleLogout = () => {
    logout();
    toast.success(t("auth.logoutSuccess"));
  };

  const handleLanguageChange = (languageCode: string) => {
    changeLanguage(languageCode);
    setLanguageDropdownOpen(false);
    const languageName = supportedLanguages.find((lang: { code: string; name: string }) => lang.code === languageCode)?.name;
    toast.success(`${t("language.changeSuccess")} ${languageName}`);
  };

  const openLanguageDropdown = () => setLanguageDropdownOpen(true);
  const closeLanguageDropdown = () => setLanguageDropdownOpen(false);
  const toggleLanguageDropdown = () => setLanguageDropdownOpen((open) => !open);

  return {
    user,
    t,
    currentLanguage,
    supportedLanguages,
    languageDropdownOpen,
    openLanguageDropdown,
    closeLanguageDropdown,
    toggleLanguageDropdown,
    handleLogout,
    handleLanguageChange,
  };
}
