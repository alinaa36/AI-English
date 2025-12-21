import { BookOpen, GraduationCap, Trophy, Target } from "lucide-react";import type { LevelOption } from "../types/ondoarding.types";

export const ENGLISH_LEVELS: LevelOption[] = [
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
