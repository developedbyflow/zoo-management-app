import toast from "react-hot-toast";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";

import type { LoginFormInputs } from "./loginTypes";
import { useAuthContext } from "../../contexts/AuthContext/AuthContext";
import { useLanguageContext } from "../../contexts/LanguageContext/LanguageContext";

export function useLogin() {
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const { login, isAuthenticated } = useAuthContext();
  const { t, currentLanguage, changeLanguage, supportedLanguages } =
    useLanguageContext();
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormInputs>();

  const onSubmit = async (data: LoginFormInputs) => {
    setIsLoading(true);
    try {
      const result = await login(data.username, data.password);
      if (result.success) {
        toast.success(t("auth.loginSuccess"));
        navigate("/animals");
      } else {
        toast.error(result.error || t("auth.invalidCredentials"));
      }
    } catch (error) {
      console.error(error);
      toast.error(t("auth.invalidCredentials"));
    } finally {
      setIsLoading(false);
    }
  };

  const togglePassword = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setShowPassword(!showPassword);
  };

  return {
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
  };
}
