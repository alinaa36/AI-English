import { gql } from "@apollo/client";

export const REGISTER = gql`
  mutation Register($input: RegisterDto!) {
    register(input: $input) {
      id
    }
  }
`;

export const LOGIN_MUTATION = gql`
  mutation Login($data: LoginDto!) {
    login(data: $data) {
      id
    }
  }
`;
