import React from "react";
import { BookOpen, PenTool, Headphones, ChevronRight } from "lucide-react";

interface ActivitySelectorProps {
  onSelect: (id: string) => void;
}

export const ActivitySelector: React.FC<ActivitySelectorProps> = ({ onSelect }) => {
  const activities = [
    { id: "reading", title: "Читання", icon: BookOpen, color: "text-blue-400" },
    { id: "writing", title: "Письмо", icon: PenTool, color: "text-purple-400" },
    { id: "listening", title: "Слухання", icon: Headphones, color: "text-emerald-400" },
  ];

  return (
    <div className="fixed left-0 top-1/2 -translate-y-1/2 z-40 flex flex-col gap-4">
      {activities.map((item) => (
        <button
          key={item.id}
          onClick={() => onSelect(item.id)}
          className="group relative flex items-center p-4 pr-6 rounded-r-2xl bg-slate-900/40 backdrop-blur-md border border-white/5 translate-x-[-75%] hover:translate-x-0 transition-all duration-500 ease-in-out"
        >
          <div className="flex items-center">
            {/* Текст зліва від іконки (бачимо при наведенні) */}
            <span className="text-white font-semibold pr-4 opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
              {item.title}
            </span>

            {/* Іконка (завжди видима на самому краї) */}
            <div className={`p-1 ${item.color} group-hover:scale-110 transition-transform`}>
              <item.icon size={24} />
            </div>
          </div>

          {/* Лінія-акцент */}
          <div className={`absolute right-0 top-2 bottom-2 w-1 rounded-full ${item.color.replace("text", "bg")} opacity-50 group-hover:opacity-100`} />
        </button>
      ))}
    </div>
  );
};