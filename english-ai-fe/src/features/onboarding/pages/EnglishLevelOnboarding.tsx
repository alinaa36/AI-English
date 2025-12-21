import React from "react";
import { GraduationCap } from "lucide-react";
import { useUpdateEnglishLevel } from "../hooks/useUpdateEnglishLevel";
import { Button } from "../../common/components/Button";
import { Card } from "../../common/components/Card";
import { PageLayout } from "../../common/components/Layout/PageLayout";
import { LevelCard } from "../components/LevelCard";
import { ENGLISH_LEVELS } from "../constants/level";

export const EnglishLevelOnboarding: React.FC = () => {
  const {
    selectedLevel,
    error,
    success,
    loading,
    handleLevelSelect,
    handleSubmit,
    handleSkip,
  } = useUpdateEnglishLevel();

  return (
    <PageLayout>
      <div className="min-h-screen w-full flex items-center justify-center p-4">
        <div className="w-full max-w-3xl relative z-10">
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

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
            {ENGLISH_LEVELS.map((level, index) => (
              <LevelCard
                key={level.value}
                level={level}
                isSelected={selectedLevel === level.value}
                isDisabled={loading}
                index={index}
                onSelect={handleLevelSelect}
              />
            ))}
          </div>

          {error && (
            <Card
              gradient="from-red-900/40 to-red-800/40"
              border="border-red-500/20"
              padding="sm"
              className="mb-6 animate-in slide-in-from-top-2 fade-in"
            >
              <p className="text-red-400 text-sm font-medium text-center">
                {error}
              </p>
            </Card>
          )}

          {success && (
            <Card
              gradient="from-emerald-900/40 to-emerald-800/40"
              border="border-emerald-500/20"
              padding="sm"
              className="mb-6 animate-in zoom-in fade-in duration-300"
            >
              <p className="text-emerald-400 text-sm font-medium text-center">
                ✅ Рівень успішно збережено! Перенаправлення...
              </p>
            </Card>
          )}

          <div
            className="flex flex-col sm:flex-row gap-4 animate-in fade-in slide-in-from-bottom-4 duration-700 delay-500"
            style={{ animationFillMode: "both" }}
          >
            <Button
              onClick={handleSubmit}
              disabled={loading || !selectedLevel}
              isLoading={loading}
              fullWidth
              size="lg"
            >
              Продовжити
            </Button>

            <button
              onClick={handleSkip}
              disabled={loading}
              className="sm:w-auto px-6 py-4 text-purple-200/60 hover:text-purple-200 font-semibold transition-colors duration-300 disabled:opacity-50 hover:bg-white/5 rounded-2xl"
            >
              Пропустити
            </button>
          </div>

          <p className="text-center text-purple-200/40 text-sm mt-6 animate-in fade-in duration-1000 delay-700">
            Ви завжди зможете змінити рівень у налаштуваннях профілю
          </p>
        </div>
      </div>
    </PageLayout>
  );
};
