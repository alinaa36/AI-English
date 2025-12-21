import React from "react";
import { Spinner } from "./Spinner";

interface LoadingStateProps {
  message?: string;
  fullScreen?: boolean;
}

export const LoadingState: React.FC<LoadingStateProps> = ({
  message = "Завантаження...",
  fullScreen = true,
}) => {
  const containerClass = fullScreen
    ? "min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 flex items-center justify-center"
    : "flex items-center justify-center py-12";

  return (
    <div className={containerClass}>
      <div className="text-center">
        <Spinner size="lg" />
        <p className="text-purple-200 mt-4">{message}</p>
      </div>
    </div>
  );
};
