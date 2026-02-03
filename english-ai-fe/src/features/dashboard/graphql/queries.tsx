import { gql } from "@apollo/client";

export const GET_CURRENT_USER = gql`
  query GetUserById {
    getUserById {
      id
      email
      name
      surname
      english
    }
  }
`;

export const LOGOUT = gql`
  mutation Logout {
    logout
  }
`;