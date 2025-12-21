import React from "react";
import { CheckCircle2 } from "lucide-react";
import type { LevelOption } from "../types/ondoarding.types";

interface LevelCardProps {
  level: LevelOption;
  isSelected: boolean;
  isDisabled: boolean;
  index: number;
  onSelect: (value: string) => void;
}

export const LevelCard: React.FC<LevelCardProps> = ({
  level,
  isSelected,
  isDisabled,
  index,
  onSelect,
}) => {
  const Icon = level.icon;

  return (
    <button
      onClick={() => onSelect(level.value)}
      disabled={isDisabled}
      style={{
        animationDelay: `${index * 100}ms`,
        animationFillMode: "both",
      }}
      className={`
        relative p-5 rounded-2xl transition-all duration-300 group
        disabled:opacity-50 disabled:cursor-not-allowed
        animate-in fade-in slide-in-from-bottom-8 duration-500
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
            ${
              isSelected
                ? "scale-110 shadow-lg shadow-purple-500/20"
                : "group-hover:scale-110 group-hover:rotate-3 group-hover:shadow-lg"
            }
            transition-all duration-300 ease-out shadow-md
          `}
        >
          <Icon className="w-6 h-6 text-white" />
        </div>

        {/* Text Content */}
        <div className="flex-1 text-left">
          <h3 className="text-base font-bold text-white mb-1 group-hover:text-purple-100 transition-colors">
            {level.label}
          </h3>
          <p className="text-sm text-purple-200/60 group-hover:text-purple-200/80 transition-colors">
            {level.description}
          </p>
        </div>

        {/* Selected Indicator */}
        {isSelected && (
          <div className="flex-shrink-0">
            <CheckCircle2 className="w-6 h-6 text-purple-400 animate-in zoom-in spin-in-90 duration-300" />
          </div>
        )}
      </div>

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
      />
    </button>
  );
};
