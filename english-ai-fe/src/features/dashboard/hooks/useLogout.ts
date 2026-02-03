import { useNavigate } from "react-router-dom";
import { LOGOUT } from "../graphql/queries";
import { useApolloClient, useMutation } from "@apollo/client/react";
export const useLogout = () => {
  const navigate = useNavigate();
  const client = useApolloClient();

  const [logoutMutation, { loading }] = useMutation(LOGOUT);

  const logout = async () => {
    try {
      await logoutMutation();
    } catch (err) {
    } finally {
      await client.clearStore();

      navigate("/login", { replace: true });
    }
  };

  return { logout, loading };
};
