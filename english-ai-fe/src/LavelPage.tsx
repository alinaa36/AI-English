import React, { useState } from "react";
import { CombinedGraphQLErrors, gql } from "@apollo/client";
import { useMutation } from "@apollo/client/react";
import { useNavigate } from "react-router-dom";
import {
  BookOpen,
  GraduationCap,
  Trophy,
  Target,
  CheckCircle2,
} from "lucide-react";

const UPDATE_ENGLISH_LEVEL = gql`
  mutation UpdateUser($level: String!) {
    updateUser(input: { english: $level }) {
      id
      english
    }
  }
`;

interface LevelOption {
  value: string;
  label: string;
  description: string;
  icon: typeof BookOpen;
  color: string;
}

const levels: LevelOption[] = [
  {
    value: "BEGINNER",
    label: "A1 - Beginner",
    description: "Я тільки починаю вивчати англійську",
    icon: BookOpen,
    color: "from-green-500 to-emerald-500",
  },
  {
    value: "ELEMENTARY",
    label: "A2 - Elementary",
    description: "Знаю базові фрази та слова",
    icon: Target,
    color: "from-blue-500 to-cyan-500",
  },
  {
    value: "INTERMEDIATE",
    label: "B1 - Intermediate",
    description: "Можу підтримати просту розмову",
    icon: GraduationCap,
    color: "from-purple-500 to-violet-500",
  },
  {
    value: "UPPER_INTERMEDIATE",
    label: "B2 - Upper-Intermediate",
    description: "Впевнено спілкуюсь на більшість тем",
    icon: Trophy,
    color: "from-orange-500 to-amber-500",
  },
  {
    value: "ADVANCED",
    label: "C1 - Advanced",
    description: "Вільно володію мовою",
    icon: Trophy,
    color: "from-red-500 to-pink-500",
  },
  {
    value: "C2",
    label: "C2 - Proficiency",
    description: "Носій або майже носій мови",
    icon: Trophy,
    color: "from-indigo-500 to-purple-600",
  },
];

export const EnglishLevelOnboarding: React.FC = () => {
  const navigate = useNavigate();
  const [selectedLevel, setSelectedLevel] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  const [updateEnglishLevel] = useMutation(UPDATE_ENGLISH_LEVEL, {
    onError: (error) => {
      console.log("Alina - повний об'єкт помилки:", error);

      // Перевіряємо, чи це GraphQL помилки
      if (CombinedGraphQLErrors.is(error)) {
        console.log("Alina - GraphQL errors:", error.errors);

        // Отримуємо код помилки з extensions
        const errorCode = error.errors[0]?.extensions?.code;
        const statusCode = error.errors[0]?.extensions?.statusCode;

        console.log("Alina - код помилки:", errorCode); // "UNAUTHENTICATED"
        console.log("Alina - статус код:", statusCode); // 401

        // Обробка конкретних кодів помилок
        if (errorCode === "UNAUTHENTICATED") {
          setError("Необхідно увійти в систему");
          // navigate("/login");
        } else {
          setError(error.message || "Не вдалося оновити рівень");
        }
      } else {
        // Інші типи помилок (network errors, etc.)
        console.log("Alina - інша помилка:", error);
        setError("Помилка з'єднання");
      }

      setIsLoading(false);
    },
    onCompleted: (data) => {
      setSuccess(true);
      setIsLoading(false);
      navigate("/dashboard", { replace: true });
    },
  });

  const handleSubmit = async () => {
    if (!selectedLevel) {
      setError("Будь ласка, оберіть свій рівень англійської");
      return;
    }

    try {
      await updateEnglishLevel({
        variables: { level: selectedLevel },
      });
    } catch (errors) {
      console.log("Alina");
      console.error("error:", errors);
    }
  };

  const handleSkip = () => {
    navigate("/dashboard", { replace: true });
  };

  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-gradient-to-br from-indigo-950 via-purple-950 to-slate-900 p-4">
      <div className="w-full max-w-3xl relative z-10">
        {/* Header - added fade-in animation */}
        <div className="text-center mb-12 animate-in fade-in slide-in-from-top-4 duration-700">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-purple-500/10 backdrop-blur-sm rounded-2xl mb-4 border border-purple-500/20 shadow-lg shadow-purple-500/10">
            <GraduationCap className="w-8 h-8 text-purple-400" />
          </div>
          <h1 className="text-4xl font-bold text-white mb-3">
            Який ваш рівень англійської?
          </h1>
          <p className="text-purple-200/60 text-base">
            Це допоможе нам підібрати матеріали саме для вас
          </p>
        </div>

        {/* Level Options Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
          {levels.map((level, index) => {
            const Icon = level.icon;
            const isSelected = selectedLevel === level.value;

            return (
              <button
                key={level.value}
                onClick={() => {
                  setSelectedLevel(level.value);
                  setError(null);
                }}
                disabled={isLoading}
                // Анімація появи (cascade effect)
                style={{
                  animationDelay: `${index * 100}ms`,
                  animationFillMode: "both",
                }}
                className={`
                  relative p-5 rounded-2xl transition-all duration-300 group
                  disabled:opacity-50 disabled:cursor-not-allowed
                  animate-in fade-in slide-in-from-bottom-8 duration-500
                  
                  /* Hover Effects added here without changing base design */
                  hover:-translate-y-1 hover:shadow-xl hover:shadow-purple-900/20 hover:bg-white/[0.02]
                  active:scale-[0.98]
                `}
              >
                {/* Content */}
                <div className="relative flex items-center space-x-4">
                  <div
                    className={`
                      flex-shrink-0 w-12 h-12 rounded-xl flex items-center justify-center
                      bg-gradient-to-br ${level.color}
                      /* Enhanced Icon Container Animations */
                      ${
                        isSelected
                          ? "scale-110 shadow-lg shadow-purple-500/20"
                          : "group-hover:scale-110 group-hover:rotate-3 group-hover:shadow-lg"
                      }
                      transition-all duration-300 ease-out
                      shadow-md
                    `}
                  >
                    <Icon className="w-6 h-6 text-white" />
                  </div>

                  <div className="flex-1 text-left">
                    <h3 className="text-base font-bold text-white mb-1 group-hover:text-purple-100 transition-colors">
                      {level.label}
                    </h3>
                    <p className="text-sm text-purple-200/60 group-hover:text-purple-200/80 transition-colors">
                      {level.description}
                    </p>
                  </div>

                  {isSelected && (
                    <div className="flex-shrink-0">
                      <CheckCircle2 className="w-6 h-6 text-purple-400 animate-in zoom-in spin-in-90 duration-300" />
                    </div>
                  )}
                </div>

                {/* Bottom border */}
                <div
                  className={`
                    absolute bottom-0 left-0 w-full h-px 
                    bg-gradient-to-r from-transparent via-purple-500/50 to-transparent
                    ${
                      isSelected
                        ? "via-purple-400 opacity-100 scale-x-100"
                        : "opacity-0 scale-x-50 group-hover:opacity-100 group-hover:scale-x-90"
                    }
                    transition-all duration-500
                  `}
                ></div>
              </button>
            );
          })}
        </div>

        {/* Error Message */}
        {error && (
          <div className="mb-6 p-4 rounded-2xl bg-red-500/10 backdrop-blur-sm border border-red-500/20 animate-in slide-in-from-top-2 fade-in">
            <p className="text-red-400 text-sm font-medium text-center">
              {error}
            </p>
          </div>
        )}

        {/* Success Message */}
        {success && (
          <div className="mb-6 p-4 rounded-2xl bg-emerald-500/10 backdrop-blur-sm border border-emerald-500/20 animate-in zoom-in fade-in duration-300">
            <p className="text-emerald-400 text-sm font-medium text-center">
              ✅ Рівень успішно збережено! Перенаправлення...
            </p>
          </div>
        )}

        {/* Action Buttons */}
        <div
          className="flex flex-col sm:flex-row gap-4 animate-in fade-in slide-in-from-bottom-4 duration-700 delay-500"
          style={{ animationFillMode: "both" }}
        >
          <button
            onClick={handleSubmit}
            disabled={isLoading || !selectedLevel}
            className="flex-1 py-4 px-6 bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white font-bold rounded-2xl transition-all duration-300 shadow-lg shadow-purple-500/30 hover:shadow-xl hover:shadow-purple-500/40 hover:-translate-y-0.5 hover:scale-[1.02] active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100 disabled:hover:translate-y-0"
          >
            {isLoading ? "Збереження..." : "Продовжити"}
          </button>

          <button
            onClick={handleSkip}
            disabled={isLoading}
            className="sm:w-auto px-6 py-4 text-purple-200/60 hover:text-purple-200 font-semibold transition-colors duration-300 disabled:opacity-50 hover:bg-white/5 rounded-2xl"
          >
            Пропустити
          </button>
        </div>

        {/* Footer Note */}
        <p className="text-center text-purple-200/40 text-sm mt-6 animate-in fade-in duration-1000 delay-700">
          Ви завжди зможете змінити рівень у налаштуваннях профілю
        </p>
      </div>
    </div>
  );
};
