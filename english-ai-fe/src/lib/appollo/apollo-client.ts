import { ApolloClient, ApolloLink } from "@apollo/client";
import { errorLink } from "./links/errorLink";
import { httpLink } from "./links/httpLink";
import { cache } from "./cache/cache";

export const client = new ApolloClient({
  link: ApolloLink.from([errorLink, httpLink]),
  cache: cache,
});
