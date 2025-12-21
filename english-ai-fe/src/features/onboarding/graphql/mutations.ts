import { gql } from "@apollo/client";

export const UPDATE_ENGLISH_LEVEL = gql`
  mutation UpdateUser($level: String!) {
    updateUser(input: { english: $level }) {
      id
      english
    }
  }
`;
