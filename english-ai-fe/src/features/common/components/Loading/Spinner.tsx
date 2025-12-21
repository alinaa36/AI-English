import React from "react";

interface SpinnerProps {
  size?: "sm" | "md" | "lg";
  color?: string;
}

export const Spinner: React.FC<SpinnerProps> = ({ 
  size = "md",
  color = "border-purple-500"
}) => {
  const sizeClasses = {
    sm: "h-6 w-6",
    md: "h-12 w-12",
    lg: "h-16 w-16",
  };

  return (
    <div className={`inline-block animate-spin rounded-full ${sizeClasses[size]} border-b-2 ${color}`} />
  );
};