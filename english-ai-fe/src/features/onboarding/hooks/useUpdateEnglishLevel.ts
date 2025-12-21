import { useState, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import { UPDATE_ENGLISH_LEVEL } from "../graphql/mutations";
import type { UpdateEnglishLevelResponse } from "../types/ondoarding.types";
import { useMutation } from "@apollo/client/react";

export const useUpdateEnglishLevel = () => {
  const navigate = useNavigate();
  const [selectedLevel, setSelectedLevel] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  const [updateEnglishLevel, { loading }] =
    useMutation<UpdateEnglishLevelResponse>(UPDATE_ENGLISH_LEVEL, {
      onError: () => {
        setError("Помилка з'єднання. Перевірте інтернет");
      },
      onCompleted: () => {
        setSuccess(true);

        setTimeout(() => {
          navigate("/dashboard", { replace: true });
        }, 1500);
      },
    });

  const handleLevelSelect = useCallback((level: string) => {
    setSelectedLevel(level);
    setError(null);
  }, []);

  const handleSubmit = useCallback(async () => {
    if (!selectedLevel) {
      setError("Будь ласка, оберіть свій рівень англійської");
      return;
    }

    setError(null);

    try {
      await updateEnglishLevel({
        variables: { level: selectedLevel },
      });
    } catch (err) {
      console.error("Mutation execution error:", err);
    }
  }, [selectedLevel, updateEnglishLevel]);

  const handleSkip = useCallback(() => {
    navigate("/dashboard", { replace: true });
  }, [navigate]);

  return {
    selectedLevel,
    error,
    success,
    loading,
    handleLevelSelect,
    handleSubmit,
    handleSkip,
  };
};
