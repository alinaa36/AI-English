import React from "react";
import { ChevronDown } from "lucide-react";

interface Option {
  value: string;
  label: string;
}

interface SelectInputProps {
  name: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLSelectElement>) => void;
  options: Option[];
  icon?: React.ReactNode;
}

const SelectInput: React.FC<SelectInputProps> = ({ name, value, onChange, options, icon }) => {
  return (
    <div className="relative">
      {/* Ліва іконка (якщо передана) */}
      {icon && (
        <div className="absolute left-3 top-1/2 -translate-y-1/2 text-emerald-600 pointer-events-none">
          {icon}
        </div>
      )}

      <select
        name={name}
        value={value}
        onChange={onChange}
        className={`
          w-full py-3 px-4 bg-emerald-50 border border-emerald-200 rounded-xl outline-none
          transition-all duration-200 text-emerald-900 appearance-none cursor-pointer
          focus:border-emerald-600 focus:ring-2 focus:ring-emerald-600/20
          placeholder:text-emerald-400/60
          ${icon ? "pl-10" : "pl-4"} 
          pr-10
        `}
      >
        {options.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>

      {/* Права стрілка (кастомна) */}
      <div className="absolute right-3 top-1/2 -translate-y-1/2 text-emerald-600 pointer-events-none">
        <ChevronDown size={20} />
      </div>
    </div>
  );
};

export default SelectInput;