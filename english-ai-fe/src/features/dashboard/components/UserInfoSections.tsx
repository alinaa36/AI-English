import React from "react";
import { Card } from "../../common/components/Card";
import type { User } from "../types/dashboard.types";

interface UserInfoSectionProps {
  user: User;
}

export const UserInfoSection: React.FC<UserInfoSectionProps> = ({ user }) => {
  return (
    <Card gradient="from-slate-900/50 to-slate-800/50">
      <h3 className="text-xl font-bold text-white mb-4">Інформація про профіль</h3>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
        <div>
          <p className="text-purple-300/70 mb-1">Повне ім'я</p>
          <p className="text-white font-medium">{user.name} {user.surname ?? null}</p>
        </div>
        <div>
          <p className="text-purple-300/70 mb-1">Email</p>
          <p className="text-white font-medium">{user.email}</p>
        </div>
        <div>
          <p className="text-purple-300/70 mb-1">Рівень англійської</p>
          <p className="text-white font-medium">{user.english}</p>
        </div>
        <div>
          <p className="text-purple-300/70 mb-1">ID користувача</p>
          <p className="text-white font-medium font-mono text-xs">{user.id}</p>
        </div>
      </div>
    </Card>
  );
};