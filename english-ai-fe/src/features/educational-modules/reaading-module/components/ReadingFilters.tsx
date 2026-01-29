interface ReadingFiltersProps {
  levels: string[];
  categories: string[];
  onFilterChange: (filterType: string, value: string) => void;
}

const ReadingFilters = ({ levels, categories, onFilterChange }: ReadingFiltersProps) => {
  const selectStyle = "bg-[#251445] border border-white/10 text-white text-sm rounded-xl focus:ring-purple-500 focus:border-purple-500 block w-full p-3 outline-none appearance-none";

  return (
    <div className="flex flex-col md:flex-row gap-4 mb-8">
      <div className="relative flex-1">
        <select className={selectStyle} onChange={(e) => onFilterChange('level', e.target.value)}>
          <option value="">Оберіть рівень</option>
          {levels.map(l => <option key={l} value={l}>{l}</option>)}
        </select>
      </div>
      
      <div className="relative flex-1">
        <select className={selectStyle} onChange={(e) => onFilterChange('category', e.target.value)}>
          <option value="">Усі категорії</option>
          {categories.map(c => <option key={c} value={c}>{c}</option>)}
        </select>
      </div>
    </div>
  );
};

export default ReadingFilters;