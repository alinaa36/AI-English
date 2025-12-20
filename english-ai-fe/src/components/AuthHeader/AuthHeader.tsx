import { BookOpen } from "lucide-react";


export const AuthHeader: React.FC = () => {
  return (
    <div className="flex flex-col items-center text-center mb-8">
      {/* Logo Container */}
      {/* <div className="mb-6 relative group">
        <div className="absolute -inset-1 bg-purple-500/20 rounded-2xl blur-sm group-hover:bg-purple-500/30 transition-all duration-300"></div>
        <div className="relative bg-gradient-to-br from-purple-500 to-indigo-600 p-4 rounded-2xl shadow-lg shadow-purple-500/30 transform group-hover:scale-105 transition-all duration-300">
          <BookOpen className="w-8 h-8 text-white drop-shadow-md" />
        </div>
      </div> */}

      {/* Title */}
      <h1 className="text-3xl font-bold text-white mb-3 tracking-tight">
        AI English Teacher
      </h1>

      {/* Subtitle */}
      <p className="text-purple-200/70 font-medium text-lg max-w-xs sm:max-w-sm leading-relaxed">
        Розпочніть свій шлях до вивчення англійської мови
      </p>
    </div>
  );
};