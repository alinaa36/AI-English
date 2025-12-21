import type { LucideIcon } from "lucide-react";

export interface LevelOption {
  value: string;
  label: string;
  description: string;
  icon: LucideIcon;
  color: string;
}

export interface UpdateEnglishLevelResponse {
  updateUser: {
    id: string;
    english: string;
  };
}

export interface UpdateEnglishLevelInput {
  level: string;
}
