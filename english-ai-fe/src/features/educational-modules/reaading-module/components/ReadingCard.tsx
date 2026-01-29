
interface ReadingCardProps {
  title: string;
  snippet: string;
  level: string;
  category: string;
}

const ReadingCard = ({ title, snippet, level, category }: ReadingCardProps) => {
  return (
    <div className="bg-[#2d1b4e]/60 border border-white/10 p-6 rounded-2xl backdrop-blur-md hover:border-purple-500/50 transition-all cursor-pointer group">
      <div className="flex justify-between items-start mb-4">
        <span className="text-[10px] uppercase tracking-wider bg-purple-600/30 text-purple-300 px-2 py-1 rounded">
          {level}
        </span>
        <span className="text-xs text-gray-400">{category}</span>
      </div>
      <h3 className="text-xl font-bold text-white mb-2 group-hover:text-purple-400 transition-colors">
        {title}
      </h3>
      <p className="text-gray-400 text-sm leading-relaxed line-clamp-2">
        {snippet}...
      </p>
      <div className="mt-4 flex items-center text-purple-400 text-sm font-medium">
        Читати далі
        <svg
          className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="9 5l7 7-7 7"
          />
        </svg>
      </div>
    </div>
  );
};

export default ReadingCard;
