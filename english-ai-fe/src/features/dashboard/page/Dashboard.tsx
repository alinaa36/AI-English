import React from "react";
import { Trophy, TrendingUp, BookOpen } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useCurrentUser } from "../hooks/useCurrentUser";
import { LoadingState } from "../../common/components/Loading/LoadingState";
import { Button } from "../../common/components/Button";
import { Card } from "../../common/components/Card";
import { PageLayout } from "../../common/components/Layout/PageLayout";
import { DashboardHeader } from "../components/DashboardHeader";
import { StatsCard } from "../components/StatsCard";
import { UserInfoSection } from "../components/UserInfoSections";
import { WelcomeSection } from "../components/WelcomeSection";
import { ActivitySelector } from "../components/ActivitySelector"; // ПЕРЕВІРТЕ ШЛЯХ
import { useNavigate } from "react-router-dom";
import { containerVariants, itemVariants } from "../../common/animation/constants";

export const Dashboard: React.FC = () => {
  const { user, loading, error } = useCurrentUser();
  const navigate = useNavigate();

  const handleActivitySelect = (id: string) => {
    navigate(`/${id}`);
  };

  if (loading) return <LoadingState />;
  if (error || !user) return null;

  return (
    <PageLayout fullScreen>
      <DashboardHeader user={user} onLogout={() => {}} />

      {/* 1. Меню тепер "в пустоті" зліва */}
      <ActivitySelector onSelect={handleActivitySelect} />

      <AnimatePresence mode="wait">
        <motion.main
          key="dashboard-main"
          variants={containerVariants}
          initial="initial"
          animate="animate"
          exit="exit"
          className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col items-center"
        >
          {/* Статистика */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="flex flex-wrap justify-center gap-12 md:gap-20 my-12"
          >
            <StatsCard
              title="Уроки"
              value={15}
              maxValue={25}
              icon={Trophy}
              colors={{ iconColor: "text-purple-400", strokeColor: "#a855f7" }}
            />
            <StatsCard
              title="Дні"
              value={6}
              maxValue={7}
              icon={TrendingUp}
              colors={{ iconColor: "text-blue-400", strokeColor: "#3b82f6" }}
            />
            <StatsCard
              title="Слова"
              value={280}
              maxValue={500}
              icon={BookOpen}
              colors={{ iconColor: "text-emerald-400", strokeColor: "#10b981" }}
            />
          </motion.div>

          {/* Секції Welcome та UserInfo */}
          <div className="w-full space-y-8">
            <motion.div variants={itemVariants}>
              <WelcomeSection
                englishLevel={user.english || ""}
                onStartLearning={() => {}}
              />
            </motion.div>

            <motion.div variants={itemVariants}>
              <UserInfoSection user={user} />
            </motion.div>
          </div>
        </motion.main>
      </AnimatePresence>
    </PageLayout>
  );
};