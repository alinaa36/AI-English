import React from "react";

interface PageLayoutProps {
  children: React.ReactNode;
  fullScreen?: boolean;
}

export const PageLayout: React.FC<PageLayoutProps> = ({
  children,
  fullScreen = true,
}) => {
  const containerClass = fullScreen
    ? "min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900"
    : "bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900";

  return <div className={containerClass}>{children}</div>;
};
