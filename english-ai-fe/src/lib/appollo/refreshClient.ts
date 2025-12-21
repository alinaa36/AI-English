import { ApolloClient } from "@apollo/client";
import { httpLink } from "./links/httpLink";
import { cache } from "./cache/cache";

export const refreshClient = new ApolloClient({
  link: httpLink,
  cache: cache,
});
