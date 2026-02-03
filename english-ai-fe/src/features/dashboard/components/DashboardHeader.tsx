import React from "react";
import { useNavigate } from "react-router-dom";
import { BookOpen, LogOut, Settings } from "lucide-react";
import { Header } from "../../common/components/Layout/Header";
import type { User } from "../types/dashboard.types";
import { useLogout } from "../hooks/useLogout";
interface DashboardHeaderProps {
  user: User;
  onLogout: () => void;
}

export const DashboardHeader: React.FC<DashboardHeaderProps> = ({
  user,
  onLogout,
}) => {
  const navigate = useNavigate();
  const { logout, loading } = useLogout();

  return (
    <Header>
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-indigo-600 rounded-xl flex items-center justify-center">
            <BookOpen className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-white">
              Привіт, {user.name}! 👋
            </h1>
            <p className="text-sm text-purple-300/70">
              Рівень:{" "}
              <span className="font-semibold text-purple-400">
                {user.english}
              </span>
            </p>
          </div>
        </div>
        <div className="flex items-center space-x-2">
          <button
            onClick={() => navigate("/settings")}
            className="p-2 hover:bg-purple-500/20 rounded-lg transition-colors"
            aria-label="Налаштування"
          >
            <Settings className="w-5 h-5 text-purple-300" />
          </button>
          <button
            onClick={logout}
            className="flex items-center space-x-2 px-4 py-2 bg-red-500/10 hover:bg-red-500/20 text-red-400 rounded-lg transition-colors"
          >
            <LogOut className="w-4 h-4" />
            <span className="hidden sm:inline">Вийти</span>
          </button>
        </div>
      </div>
    </Header>
  );
};
