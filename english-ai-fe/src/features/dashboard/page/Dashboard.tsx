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
import { containerVariants, itemVariants } from "../../common/animation/constants";

export const Dashboard: React.FC = () => {
  const { user, loading, error } = useCurrentUser();

  const handleStartLearning = () => {
    console.log("Start learning");
  };

  if (loading) return <LoadingState />;

  if (error) {
    return (
      <PageLayout>
        <div className="min-h-screen flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
          >
            <Card
              gradient="from-red-900/40 to-red-800/40"
              border="border-red-500/30"
            >
              <p className="text-red-400 text-center mb-4">{error.message}</p>
              <Button variant="danger" fullWidth>
                Повернутися до входу
              </Button>
            </Card>
          </motion.div>
        </div>
      </PageLayout>
    );
  }

  if (!user) return null;

  return (
    <PageLayout fullScreen>
      <DashboardHeader user={user} onLogout={() => {}} />

      <AnimatePresence mode="wait">
        <motion.main
          key="dashboard-main"
          variants={containerVariants}
          initial="initial"
          animate="animate"
          exit="exit"
          className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8"
        >
          <motion.div 
            variants={itemVariants} 
            className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8"
          >
            <StatsCard
              title="Завершених уроків"
              value={0}
              icon={Trophy}
              colors={{
                gradient: "from-purple-500/20 to-indigo-500/20",
                border: "border-purple-700/30",
                iconBg: "bg-purple-500/30",
                iconColor: "text-purple-400",
                textColor: "text-purple-200",
              }}
            />
            <StatsCard
              title="Днів підряд"
              value={0}
              icon={TrendingUp}
              colors={{
                gradient: "from-blue-500/20 to-cyan-500/20",
                border: "border-blue-700/30",
                iconBg: "bg-blue-500/30",
                iconColor: "text-blue-400",
                textColor: "text-blue-200",
              }}
            />
            <StatsCard
              title="Вивчено слів"
              value={0}
              icon={BookOpen}
              colors={{
                gradient: "from-green-500/20 to-emerald-500/20",
                border: "border-green-700/30",
                iconBg: "bg-green-500/30",
                iconColor: "text-green-400",
                textColor: "text-green-200",
              }}
            />
          </motion.div>

          <motion.div variants={itemVariants}>
            <WelcomeSection
              englishLevel={user.english || ""}
              onStartLearning={handleStartLearning}
            />
          </motion.div>

          <motion.div variants={itemVariants} className="mt-8">
            <UserInfoSection user={user} />
          </motion.div>
        </motion.main>
      </AnimatePresence>
    </PageLayout>
  );
};