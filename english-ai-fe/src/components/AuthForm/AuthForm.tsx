import React, { useState } from "react";
import { Lock, Mail, User, Eye, EyeOff } from "lucide-react";
import { gql } from "@apollo/client";
import { useMutation } from "@apollo/client/react";
import { useNavigate } from "react-router-dom";

interface RegisterResponse {
  register: {
    id: string;
  };
}

const REGISTER = gql`
  mutation Register($input: RegisterDto!) {
    register(input: $input) {
      id
    }
  }
`;

export const AuthForm: React.FC = () => {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [focused, setFocused] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [register] = useMutation<RegisterResponse>(REGISTER, {
    onCompleted: (data) => {
      navigate("/onboarding/english-level");
    },
    onError: (error) => {
      const gqlError = (error as any)?.graphQLErrors?.[0];
      console.log("GraphQL Error Details:", gqlError);
      
      
      console.log("Registration error:", error.message);
      console.log("Registration error:", error.name);
      console.log("Registration error details:", error.stack);    

      setError(error.message || "Помилка реєстрації. Спробуйте ще раз.");
    },
  });

  const [body, setBody] = useState({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const payload = {
    name: body.firstName,
    surname: body.lastName,
    email: body.email,
    password: body.password,
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setBody((prevBody) => ({
      ...prevBody,
      [name]: value,
    }));
  };

  const handleSubmit = async () => {
    if (!body.password || !body.confirmPassword) {
      setError("Будь ласка, заповніть обидва поля пароля.");
      return;
    }

    if (body.password !== body.confirmPassword) {
      setError("Паролі не співпадають.");
      return;
    }

    setError(null);

    await register({
      variables: { input: payload },
    });
  };
  const inputClasses =
    "w-full bg-transparent text-white placeholder-purple-300/40 pl-12 pr-4 py-4 focus:outline-none transition-all duration-300";
  const iconClasses =
    "absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 transition-all duration-300";

  return (
    <div className="min-h-screen w-full flex items-center justify-center  bg-gradient-to-br from-indigo-950 via-purple-950 to-slate-900">
      <div className="w-full max-w-md relative z-10">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-white mb-3">
            Створити акаунт
          </h1>
          <p className="text-purple-200/60 text-base">
            Приєднуйтесь до нас для вивчення мови
          </p>
        </div>

        <div className="space-y-6">
          <div className="grid grid-cols-2 gap-4">
            <div
              className="relative group"
              onFocus={() => setFocused("firstName")}
              onBlur={() => setFocused(null)}
            >
              <User
                className={`${iconClasses} ${
                  focused === "firstName"
                    ? "text-purple-400 scale-110"
                    : "text-purple-400/60"
                }`}
              />
              <input
                type="text"
                placeholder="Ім'я"
                className={inputClasses}
                onChange={handleInputChange}
                name="firstName"
                value={body.firstName}
              />
              <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-purple-500/50 to-transparent"></div>
            </div>
            <div
              className="relative group"
              onFocus={() => setFocused("lastName")}
              onBlur={() => setFocused(null)}
            >
              <User
                className={`${iconClasses} ${
                  focused === "lastName"
                    ? "text-purple-400 scale-110"
                    : "text-purple-400/60"
                }`}
              />
              <input
                type="text"
                placeholder="Прізвище"
                className={inputClasses}
                onChange={handleInputChange}
                name="lastName"
                value={body.lastName}
              />
              <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-purple-500/50 to-transparent"></div>
            </div>
          </div>

          <div
            className="relative group"
            onFocus={() => setFocused("email")}
            onBlur={() => setFocused(null)}
          >
            <Mail
              className={`${iconClasses} ${
                focused === "email"
                  ? "text-purple-400 scale-110"
                  : "text-purple-400/60"
              }`}
            />
            <input
              type="email"
              placeholder="Ваша електронна пошта"
              className={inputClasses}
              onChange={handleInputChange}
              name="email"
              value={body.email}
            />
            <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-purple-500/50 to-transparent"></div>
          </div>

          <div
            className="relative group"
            onFocus={() => setFocused("password")}
            onBlur={() => setFocused(null)}
          >
            <Lock
              className={`${iconClasses} ${
                focused === "password"
                  ? "text-purple-400 scale-110"
                  : "text-purple-400/60"
              }`}
            />
            <input
              type={showPassword ? "text" : "password"}
              placeholder="Створіть пароль"
              className={inputClasses}
              onChange={handleInputChange}
              name="password"
              value={body.password}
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

          <div
            className="relative group"
            onFocus={() => setFocused("confirmPassword")}
            onBlur={() => setFocused(null)}
          >
            <Lock
              className={`${iconClasses} ${
                focused === "confirmPassword"
                  ? "text-purple-400 scale-110"
                  : "text-purple-400/60"
              }`}
            />
            <input
              type={showConfirmPassword ? "text" : "password"}
              placeholder="Підтвердіть пароль"
              className={inputClasses}
              onChange={handleInputChange}
              name="confirmPassword"
              value={body.confirmPassword}
            />
            <button
              type="button"
              onClick={() => setShowConfirmPassword(!showConfirmPassword)}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-purple-400/60 hover:text-purple-300 transition-all duration-300 hover:scale-110"
            >
              {showConfirmPassword ? (
                <EyeOff className="w-5 h-5" />
              ) : (
                <Eye className="w-5 h-5" />
              )}
            </button>
            <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-purple-500/50 to-transparent"></div>
          </div>

          {error && (
            <p className="text-red-400 text-sm font-medium mt-2">{error}</p>
          )}

          <button
            type="button"
            onClick={handleSubmit}
            className="w-full py-4 px-6 bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white font-bold rounded-2xl transition-all duration-300 shadow-lg shadow-purple-500/30 hover:shadow-xl hover:shadow-purple-500/40 hover:scale-[1.02] active:scale-[0.98] mt-8"
          >
            Створити акаунт
          </button>

          <div className="text-center pt-6">
            <p className="text-purple-200/60 text-sm">
              Вже маєте акаунт?{" "}
              <a
                href="#"
                className="text-purple-400 hover:text-purple-300 font-bold transition-colors duration-300 underline decoration-purple-400/30 underline-offset-2"
              >
                Увійти
              </a>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
