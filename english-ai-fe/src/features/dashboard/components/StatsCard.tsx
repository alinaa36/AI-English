import type { LucideIcon } from "lucide-react";
import React from "react";
import { Card } from "../../common/components/Card";

interface StatsCardProps {
  title: string;
  value: number;
  icon: LucideIcon;
  colors: {
    gradient: string;
    border: string;
    iconBg: string;
    iconColor: string;
    textColor: string;
  };
}

export const StatsCard: React.FC<StatsCardProps> = ({
  title,
  value,
  icon: Icon,
  colors,
}) => {
  return (
    <Card gradient={colors.gradient} border={colors.border}>
      <div className="flex items-center justify-between mb-4">
        <div
          className={`w-12 h-12 ${colors.iconBg} rounded-xl flex items-center justify-center`}
        >
          <Icon className={`w-6 h-6 ${colors.iconColor}`} />
        </div>
        <span className="text-2xl font-bold text-white">{value}</span>
      </div>
      <h3 className={`${colors.textColor} font-medium`}>{title}</h3>
    </Card>
  );
};
