import type { LucideIcon } from "lucide-react";
import React, { useState } from "react";

interface InputFieldProps {
  icon: LucideIcon;
  type?: string;
  placeholder: string;
  name: string;
  value: string;
  onChange: (name: string, value: string) => void;
  error?: string;
}

export const InputField: React.FC<InputFieldProps> = ({
  icon: Icon,
  type = "text",
  placeholder,
  name,
  value,
  onChange,
  error,
}) => {
  const [focused, setFocused] = useState(false);

  const inputClasses =
    "w-full bg-transparent text-white placeholder-purple-300/40 pl-12 pr-4 py-4 focus:outline-none transition-all duration-300";
  const iconClasses =
    "absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 transition-all duration-300";

  return (
    <div>
      <div
        className="relative group"
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
      >
        <Icon
          className={`${iconClasses} ${
            focused ? "text-purple-400 scale-110" : "text-purple-400/60"
          }`}
        />
        <input
          type={type}
          placeholder={placeholder}
          className={inputClasses}
          onChange={(e) => onChange(name, e.target.value)}
          name={name}
          value={value}
        />
        <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-purple-500/50 to-transparent"></div>
      </div>
      {error && <p className="text-red-400 text-sm mt-1">{error}</p>}
    </div>
  );
};
