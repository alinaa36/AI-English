import React from "react";
import { gql} from "@apollo/client";
import { useNavigate } from "react-router-dom";
import { BookOpen, LogOut, Settings, Trophy, TrendingUp } from "lucide-react";
import { useQuery } from "@apollo/client/react";

const GET_CURRENT_USER = gql`
  query GetUserById {
    getUserById {
      id
      email
      name
      surname
      english
    }
  }
`;

interface User {
  id: string;
  email: string;
  name: string;
  surname: string;
  english?: string | null;
}

export const Dashboard: React.FC = () => {
  const navigate = useNavigate();
  const { data, loading, error } = useQuery<{ getUserById: User }>(GET_CURRENT_USER);

  const handleLogout = () => {
    localStorage.removeItem("accessToken");
    localStorage.removeItem("userId");
    navigate("/login", { replace: true });
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 flex items-center justify-center">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-purple-500"></div>
          <p className="text-purple-200 mt-4">Завантаження...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 flex items-center justify-center p-4">
        <div className="bg-red-500/10 border border-red-500/30 rounded-xl p-6 max-w-md">
          <p className="text-red-400 text-center">{error.message}</p>
          <button
            onClick={handleLogout}
            className="mt-4 w-full py-2 px-4 bg-red-500/20 hover:bg-red-500/30 text-red-400 rounded-lg transition-colors"
          >
            Повернутися до входу
          </button>
        </div>
      </div>
    );
  }

  const user = data?.getUserById;

  // Якщо немає рівня англійської - редірект на onboarding
  if (!user?.english) {
    navigate("/onboarding/english-level", { replace: true });
    return null;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      {/* Header */}
      <header className="border-b border-purple-700/30 bg-slate-900/50 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-indigo-600 rounded-xl flex items-center justify-center">
                <BookOpen className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-white">
                  Привіт, {user?.name}! 👋
                </h1>
                <p className="text-sm text-purple-300/70">
                  Рівень: <span className="font-semibold text-purple-400">{user?.english}</span>
                </p>
              </div>
            </div>
            <div className="flex items-center space-x-2">
              <button
                onClick={() => navigate("/settings")}
                className="p-2 hover:bg-purple-500/20 rounded-lg transition-colors"
              >
                <Settings className="w-5 h-5 text-purple-300" />
              </button>
              <button
                onClick={handleLogout}
                className="flex items-center space-x-2 px-4 py-2 bg-red-500/10 hover:bg-red-500/20 text-red-400 rounded-lg transition-colors"
              >
                <LogOut className="w-4 h-4" />
                <span className="hidden sm:inline">Вийти</span>
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-gradient-to-br from-purple-500/20 to-indigo-500/20 backdrop-blur-xl rounded-2xl border border-purple-700/30 p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 bg-purple-500/30 rounded-xl flex items-center justify-center">
                <Trophy className="w-6 h-6 text-purple-400" />
              </div>
              <span className="text-2xl font-bold text-white">0</span>
            </div>
            <h3 className="text-purple-200 font-medium">Завершених уроків</h3>
          </div>

          <div className="bg-gradient-to-br from-blue-500/20 to-cyan-500/20 backdrop-blur-xl rounded-2xl border border-blue-700/30 p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 bg-blue-500/30 rounded-xl flex items-center justify-center">
                <TrendingUp className="w-6 h-6 text-blue-400" />
              </div>
              <span className="text-2xl font-bold text-white">0</span>
            </div>
            <h3 className="text-blue-200 font-medium">Днів підряд</h3>
          </div>

          <div className="bg-gradient-to-br from-green-500/20 to-emerald-500/20 backdrop-blur-xl rounded-2xl border border-green-700/30 p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 bg-green-500/30 rounded-xl flex items-center justify-center">
                <BookOpen className="w-6 h-6 text-green-400" />
              </div>
              <span className="text-2xl font-bold text-white">0</span>
            </div>
            <h3 className="text-green-200 font-medium">Вивчено слів</h3>
          </div>
        </div>

        {/* Welcome Message */}
        <div className="bg-gradient-to-br from-purple-900/40 to-indigo-900/40 backdrop-blur-xl rounded-2xl border border-purple-700/30 p-8 text-center">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-purple-500/20 rounded-full mb-6">
            <BookOpen className="w-10 h-10 text-purple-400" />
          </div>
          <h2 className="text-3xl font-bold text-white mb-4">
            Ласкаво просимо до вашого особистого кабінету!
          </h2>
          <p className="text-purple-200/70 text-lg mb-6 max-w-2xl mx-auto">
            Ви успішно встановили рівень англійської <span className="font-bold text-purple-400">{user?.english}</span>.
            Тепер ви можете почати навчання!
          </p>
          <button className="px-8 py-4 bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white font-bold rounded-2xl transition-all duration-300 shadow-lg shadow-purple-500/30 hover:shadow-xl hover:shadow-purple-500/40 hover:scale-105 active:scale-95">
            Почати навчання
          </button>
        </div>

        {/* User Info */}
        <div className="mt-8 bg-slate-900/50 backdrop-blur-xl rounded-2xl border border-purple-700/30 p-6">
          <h3 className="text-xl font-bold text-white mb-4">Інформація про профіль</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
            <div>
              <p className="text-purple-300/70 mb-1">Повне ім'я</p>
              <p className="text-white font-medium">{user?.name} {user?.surname}</p>
            </div>
            <div>
              <p className="text-purple-300/70 mb-1">Email</p>
              <p className="text-white font-medium">{user?.email}</p>
            </div>
            <div>
              <p className="text-purple-300/70 mb-1">Рівень англійської</p>
              <p className="text-white font-medium">{user?.english}</p>
            </div>
            <div>
              <p className="text-purple-300/70 mb-1">ID користувача</p>
              <p className="text-white font-medium font-mono text-xs">{user?.id}</p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};