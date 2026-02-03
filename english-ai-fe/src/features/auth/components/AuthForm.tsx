import React from "react";
import { Mail, User } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useRegister } from "../hooks/useRegister";
import { Button } from "../../common/components/Button";
import { InputField } from "../../common/components/Input/InputField";
import { PageLayout } from "../../common/components/Layout/PageLayout";
import { PasswordInput } from "./PasswordInput";
import { childVariants, pageVariants } from "../../common/animation/constants";

export const AuthForm: React.FC = () => {
  const { formData, error, loading, handleInputChange, handleSubmit } =
    useRegister();

  const handleGoogleLogin = () => {
    window.location.href = "http://localhost:3000/auth/google";
  };

  return (
    <PageLayout>
      <div className="min-h-screen flex items-center justify-center p-4 overflow-hidden">
        <AnimatePresence mode="wait">
          <motion.div
            key="register-page"
            variants={pageVariants}
            initial="initial"
            animate="animate"
            exit="exit"
            className="w-full max-w-md relative z-10"
          >
            <motion.div variants={childVariants} className="text-center mb-10">
              <h1 className="text-4xl font-bold text-white mb-3 tracking-tight">
                Створити акаунт
              </h1>
              <p className="text-purple-200/60">
                Приєднуйтесь до нас для вивчення мови
              </p>
            </motion.div>

            <motion.div variants={childVariants} className="space-y-6">
              <div className="grid grid-cols-2 gap-4">
                <InputField
                  icon={User}
                  placeholder="Ім'я"
                  name="firstName"
                  value={formData.firstName}
                  onChange={handleInputChange}
                />
                <InputField
                  icon={User}
                  placeholder="Прізвище"
                  name="lastName"
                  value={formData.lastName}
                  onChange={handleInputChange}
                />
              </div>

              <InputField
                icon={Mail}
                type="email"
                placeholder="Ваша електронна пошта"
                name="email"
                value={formData.email}
                onChange={handleInputChange}
              />

              <PasswordInput
                placeholder="Створіть пароль"
                name="password"
                value={formData.password}
                onChange={handleInputChange}
              />

              <PasswordInput
                placeholder="Підтвердіть пароль"
                name="confirmPassword"
                value={formData.confirmPassword}
                onChange={handleInputChange}
              />

              {error && (
                <motion.p
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  className="text-red-400 text-sm text-center font-medium"
                >
                  {error}
                </motion.p>
              )}

              <Button
                onClick={handleSubmit}
                isLoading={loading}
                fullWidth
                size="lg"
                className="mt-6"
              >
                Створити акаунт
              </Button>

              <div className="text-center text-purple-200/60 text-sm pt-4">
                Вже маєте акаунт?{" "}
                <a
                  href="/login"
                  className="text-purple-400 font-bold transition-colors duration-300 underline decoration-purple-400/30 underline-offset-2 hover:text-purple-300"
                >
                  Увійти
                </a>
              </div>
              <Button
                onClick={handleGoogleLogin}
                fullWidth
                size="lg"
                variant="secondary"
                className="flex items-center justify-center gap-3 bg-white text-black hover:bg-gray-100"
              >
                <img src="/google.svg" alt="Google" className="w-5 h-5" />
                Продовжити з Google
              </Button>
            </motion.div>
          </motion.div>
        </AnimatePresence>
      </div>
    </PageLayout>
  );
};
