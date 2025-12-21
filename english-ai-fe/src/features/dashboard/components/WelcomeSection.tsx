import React from "react";
import { BookOpen } from "lucide-react";
import { Card } from "../../common/components/Card";
import { Button } from "../../common/components/Button";

interface WelcomeSectionProps {
  englishLevel: string;
  onStartLearning: () => void;
}

export const WelcomeSection: React.FC<WelcomeSectionProps> = ({
  englishLevel,
  onStartLearning,
}) => {
  return (
    <Card className="text-center">
      <div className="inline-flex items-center justify-center w-20 h-20 bg-purple-500/20 rounded-full mb-6">
        <BookOpen className="w-10 h-10 text-purple-400" />
      </div>
      <h2 className="text-3xl font-bold text-white mb-4">
        Ласкаво просимо до вашого особистого кабінету!
      </h2>
      <p className="text-purple-200/70 text-lg mb-6 max-w-2xl mx-auto">
        Ви успішно встановили рівень англійської{" "}
        <span className="font-bold text-purple-400">{englishLevel}</span>. Тепер
        ви можете почати навчання!
      </p>
      <Button size="lg" onClick={onStartLearning}>
        Почати навчання
      </Button>
    </Card>
  );
};
