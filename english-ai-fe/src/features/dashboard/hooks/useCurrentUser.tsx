import { useQuery } from "@apollo/client/react";
import { useNavigate } from "react-router-dom";
import { useEffect } from "react";
import { GET_CURRENT_USER } from "../graphql/queries";
import type { GetCurrentUserResponse } from "../types/dashboard.types";

export const useCurrentUser = () => {
  const navigate = useNavigate();
  const { data, loading, error } =
    useQuery<GetCurrentUserResponse>(GET_CURRENT_USER);

  const user = data?.getUserById;

  useEffect(() => {
    if (!loading && user && !user.english) {
      navigate("/onboarding/english-level", { replace: true });
    }
  }, [loading, user, navigate]);

  return {
    user,
    loading,
    error,
  };
};
