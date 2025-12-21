import React from "react";

interface CardProps {
  children: React.ReactNode;
  gradient?: string;
  border?: string;
  className?: string;
  padding?: "none" | "sm" | "md" | "lg";
}

export const Card: React.FC<CardProps> = ({
  children,
  gradient = "from-purple-900/40 to-indigo-900/40",
  border = "border-purple-700/30",
  padding = "md",
  className = "",
}) => {
  const paddingClasses = {
    none: "",
    sm: "p-4",
    md: "p-6",
    lg: "p-8",
  };

  return (
    <div
      className={`bg-gradient-to-br ${gradient} backdrop-blur-xl rounded-2xl border ${border} ${paddingClasses[padding]} ${className}`}
    >
      {children}
    </div>
  );
};