import React from "react";
import { Mail } from "lucide-react";
import { useLogin } from "../hooks/useLogin";
import { Button } from "../../common/components/Button";
import { InputField } from "../../common/components/Input/InputField";
import { PageLayout } from "../../common/components/Layout/PageLayout";
import { PasswordInput } from "./PasswordInput";
import { AnimatePresence, motion } from "framer-motion";
import { pageVariants, childVariants } from "../../common/animation/constants";

export const LoginForm: React.FC = () => {
  const { formData, error, loading, handleInputChange, handleSubmit } =
    useLogin();

  return (
    <PageLayout>
      <div className="min-h-screen w-full flex items-center justify-center p-4 overflow-hidden">
        <AnimatePresence mode="wait">
          <motion.div
            key="login-page"
            variants={pageVariants}
            initial="initial"
            animate="animate"
            exit="exit"
            className="w-full max-w-md relative z-10"
          >
            <motion.div variants={childVariants} className="text-center mb-12">
              <h1 className="text-4xl font-bold text-white mb-3 tracking-tight">
                З поверненням
              </h1>
              <p className="text-purple-200/60 text-base">
                Продовжуйте свою подорож у вивченні мови
              </p>
            </motion.div>

            <div className="space-y-6">
              <InputField
                icon={Mail}
                type="email"
                placeholder="Ваша електронна пошта"
                name="email"
                value={formData.email}
                onChange={handleInputChange}
              />

              <div className="space-y-2">
                <PasswordInput
                  placeholder="Введіть пароль"
                  name="password"
                  value={formData.password}
                  onChange={handleInputChange}
                />
                <div className="flex justify-end">
                  <a
                    href="#"
                    className="text-xs text-purple-400/60 hover:text-purple-300 transition-colors"
                  >
                    Забули пароль?
                  </a>
                </div>
              </div>

              {error && (
                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="text-red-400 text-sm font-medium"
                >
                  {error}
                </motion.p>
              )}

              <Button
                onClick={handleSubmit}
                isLoading={loading}
                fullWidth
                size="lg"
                className="mt-8"
              >
                Увійти
              </Button>

              <div className="text-center pt-6">
                <p className="text-purple-200/60 text-sm">
                  Ще не маєте акаунту?{" "}
                  <a
                    href="/register"
                    className="text-purple-400 hover:text-purple-300 font-bold transition-colors duration-300 underline decoration-purple-400/30 underline-offset-2"
                  >
                    Зареєструватися
                  </a>
                </p>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </PageLayout>
  );
};
