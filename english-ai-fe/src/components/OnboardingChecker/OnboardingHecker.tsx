import React, { useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { gql } from "@apollo/client";
import { useQuery } from "@apollo/client/react";

const GET_CURRENT_USER = gql`
  query GetCurrentUser {
    me {
      id
      englishLevel
    }
  }
`;

interface OnboardingCheckerProps {
  children: React.ReactNode;
}
export const OnboardingChecker: React.FC<OnboardingCheckerProps> = ({ children }) => {
  const navigate = useNavigate();
  const location = useLocation();

  interface CurrentUser {
    id: string;
    englishLevel?: string | null;
  }

  interface GetCurrentUserData {
    me: CurrentUser | null;
  }

  const { data, loading } = useQuery<GetCurrentUserData>(GET_CURRENT_USER, {
    skip: !localStorage.getItem("accessToken"),
  });

  useEffect(() => {
    const publicRoutes = ["/login", "/register"];
    if (publicRoutes.includes(location.pathname) || location.pathname === "/onboarding/english-level") {
      return;
    }

    if (!loading && data?.me && !data.me.englishLevel) {
      console.log("Onboarding not completed, redirecting...");
      navigate("/onboarding/english-level", { replace: true });
    }
  }, [data, loading, location.pathname, navigate]);

  if (loading && !location.pathname.startsWith("/onboarding") && !["/login", "/register"].includes(location.pathname)) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 flex items-center justify-center">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-purple-500"></div>
          <p className="text-purple-200 mt-4">Перевірка профілю...</p>
        </div>
      </div>
    );
  }

  return <>{children}</>;
};
