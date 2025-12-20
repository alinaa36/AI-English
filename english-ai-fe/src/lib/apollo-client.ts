// src/lib/apollo-client.ts
import { CombinedGraphQLErrors } from "@apollo/client";
import {
  ApolloClient,
  InMemoryCache,
  HttpLink,
  ApolloLink,
  Observable,
  gql,
} from "@apollo/client";
import { ErrorLink } from "@apollo/client/link/error/index.js";

const httpLink = new HttpLink({
  uri: "http://localhost:3000/graphql",
  credentials: "include",
});

const REFRESH_TOKEN_MUTATION = gql`
  mutation RefreshToken {
    refreshTokens
  }
`;

const errorLink = new ErrorLink(({ error, operation, forward }) => {
  if (CombinedGraphQLErrors.is(error)) {
    const unauthenticated = error.errors.find(
      err => err.extensions?.code === "UNAUTHENTICATED"
    );

    if (unauthenticated) {
      return new Observable((observer) => {
        refreshClient
          .mutate({ mutation: REFRESH_TOKEN_MUTATION })
          .then(() => {
            forward(operation).subscribe({
              next: observer.next.bind(observer),
              error: observer.error.bind(observer),
              complete: observer.complete.bind(observer),
            });
          })
          .catch((err) => observer.error(err));
      });
    }
  }
});

const refreshClient = new ApolloClient({
  link: httpLink, // ❌ без errorLink, щоб не було циклу
  cache: new InMemoryCache(),
});

export const client = new ApolloClient({
  link: ApolloLink.from([errorLink, httpLink]),
  cache: new InMemoryCache(),
});
