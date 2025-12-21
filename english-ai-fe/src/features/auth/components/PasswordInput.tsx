import React, { useState } from "react";
import { Lock, Eye, EyeOff } from "lucide-react";

interface PasswordInputProps {
  placeholder: string;
  name: string;
  value: string;
  onChange: (name: string, value: string) => void;
}

export const PasswordInput: React.FC<PasswordInputProps> = ({
  placeholder,
  name,
  value,
  onChange,
}) => {
  const [showPassword, setShowPassword] = useState(false);
  const [focused, setFocused] = useState(false);

  const inputClasses =
    "w-full bg-transparent text-white placeholder-purple-300/40 pl-12 pr-4 py-4 focus:outline-none transition-all duration-300";
  const iconClasses =
    "absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 transition-all duration-300";

  return (
    <div
      className="relative group"
      onFocus={() => setFocused(true)}
      onBlur={() => setFocused(false)}
    >
      <Lock
        className={`${iconClasses} ${
          focused ? "text-purple-400 scale-110" : "text-purple-400/60"
        }`}
      />
      <input
        type={showPassword ? "text" : "password"}
        placeholder={placeholder}
        className={inputClasses}
        onChange={(e) => onChange(name, e.target.value)}
        name={name}
        value={value}
      />
      <button
        type="button"
        onClick={() => setShowPassword(!showPassword)}
        className="absolute right-4 top-1/2 -translate-y-1/2 text-purple-400/60 hover:text-purple-300 transition-all duration-300 hover:scale-110"
      >
        {showPassword ? (
          <EyeOff className="w-5 h-5" />
        ) : (
          <Eye className="w-5 h-5" />
        )}
      </button>
      <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-purple-500/50 to-transparent"></div>
    </div>
  );
};
