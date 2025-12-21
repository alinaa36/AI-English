import { HttpLink } from "@apollo/client";

export const httpLink = new HttpLink({
  uri: "http://localhost:3000/graphql",
  credentials: "include",
});
