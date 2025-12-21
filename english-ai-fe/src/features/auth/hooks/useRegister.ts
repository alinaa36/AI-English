import { useState } from "react";
import { useMutation } from "@apollo/client/react";
import { useNavigate } from "react-router-dom";
import { REGISTER } from "../graphql/mutations";
import type { RegisterResponse, RegisterInput, RegisterFormData } from "../types/auth.types";

export const useRegister = () => {
  const navigate = useNavigate();
  const [error, setError] = useState<string | null>(null);
  const [formData, setFormData] = useState<RegisterFormData>({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const [register, { loading }] = useMutation<RegisterResponse>(REGISTER, {
    onCompleted: () => {
      navigate("/onboarding/english-level");
    },
    onError: (error) => {
      setError(error.message || "Помилка реєстрації. Спробуйте ще раз.");
    },
  });

  const handleInputChange = (name: string, value: string) => {
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const validateForm = (): boolean => {
    if (!formData.password || !formData.confirmPassword) {
      setError("Будь ласка, заповніть обидва поля пароля.");
      return false;
    }

    if (formData.password !== formData.confirmPassword) {
      setError("Паролі не співпадають.");
      return false;
    }

    setError(null);
    return true;
  };

  const handleSubmit = async () => {
    if (!validateForm()) return;

    const payload: RegisterInput = {
      name: formData.firstName,
      surname: formData.lastName,
      email: formData.email,
      password: formData.password,
    };

    await register({
      variables: { input: payload },
    });
  };

  return {
    formData,
    error,
    loading,
    handleInputChange,
    handleSubmit,
  };
};
