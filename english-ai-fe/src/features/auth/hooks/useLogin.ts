import { useState } from "react";
import { LOGIN_MUTATION } from "../graphql/mutations";
import { useMutation } from "@apollo/client/react";
import type { LoginDto, LoginData } from "../types/auth.types";
import { useNavigate } from "react-router";

export const useLogin = () => {
  const [formData, setFormData] = useState<LoginDto>({
    email: "",
    password: "",
  });

  const navigate = useNavigate();
  const [login, { loading, error }] = useMutation<LoginData, { data: LoginDto }>(
    LOGIN_MUTATION,
    {
      onCompleted: () => {setTimeout(() => {
          navigate("/dashboard", { replace: true });
        }, 1500);
      },
      onError: (err) => {
        console.error("Помилка при вході:", err.message);
      },
    }
  );

  const handleInputChange = (name: string, value: string) => {
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e?: React.FormEvent) => {
    e?.preventDefault();
    await login({
      variables: {
        data: {
          email: formData.email,
          password: formData.password,
        },
      },
    });
  };

  return {
    formData,
    loading,
    error: error?.message || null,
    handleInputChange,
    handleSubmit,
  };
};