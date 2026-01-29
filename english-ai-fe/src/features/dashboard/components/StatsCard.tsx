import type { LucideIcon } from "lucide-react";
import React, { useEffect, useState } from "react";
import { CircularProgressbar, buildStyles } from "react-circular-progressbar";
import "react-circular-progressbar/dist/styles.css";

interface StatsCardProps {
  title: string;
  value: number;
  maxValue?: number;
  icon: LucideIcon;
  colors: {
    iconColor: string;
    strokeColor: string;
  };
}

export const StatsCard: React.FC<StatsCardProps> = ({
  title,
  value,
  maxValue = 100,
  icon: Icon,
  colors,
}) => {
  // Стан для анімації "набігання"
  const [currentValue, setCurrentValue] = useState(0);

  useEffect(() => {
    // Коли компонент з'являється, ставимо затримку, щоб анімація почалася плавно
    const timeout = setTimeout(() => {
      setCurrentValue(value);
    }, 200);

    return () => clearTimeout(timeout);
  }, [value]); // Спрацює при відкритті та оновленні value

  return (
    <div className="flex flex-col items-center justify-center group">
      <div
        className="relative w-44 h-44 transition-all duration-500 group-hover:scale-110 flex items-center justify-center rounded-full"
        style={{
          filter: `drop-shadow(0 0 15px ${colors.strokeColor}55)`,
        }}
      >
        <div className="absolute inset-0">
          <CircularProgressbar
            value={currentValue} // Використовуємо анімоване значення
            maxValue={maxValue}
            strokeWidth={10} // Трохи товстіше для кращого вигляду
            styles={buildStyles({
              pathColor: colors.strokeColor,
              trailColor: "rgba(255, 255, 255, 0.05)",
              strokeLinecap: "round",
              // Налаштування плавності анімації (2 секунди)
              pathTransition: "stroke-dashoffset 2s ease-in-out",
            })}
          />
        </div>

        {/* Прозорий скляний центр */}
        <div className="w-[82%] h-[82%] rounded-full bg-white/[0.03] backdrop-blur-[4px] border border-white/10 flex flex-col items-center justify-center shadow-inner overflow-hidden">
          <Icon
            className={`w-6 h-6 ${colors.iconColor} mb-2 opacity-70 group-hover:opacity-100 transition-all duration-300`}
          />

          <div className="flex flex-col items-center leading-none">
            {/* Число також можна було б анімувати, але статичне виглядає чистіше */}
            <span className="text-4xl font-black text-white tracking-tighter mb-1">
              {value}
            </span>
            <span className="text-[10px] uppercase tracking-[0.2em] text-slate-400 font-bold">
              {title}
            </span>
          </div>

          {/* Декоративний відблиск */}
          <div className="absolute top-0 left-0 w-full h-1/2 bg-gradient-to-b from-white/5 to-transparent pointer-events-none" />
        </div>
      </div>
    </div>
  );
};
