import { ErrorLink } from "@apollo/client/link/error";
import { CombinedGraphQLErrors, Observable } from "@apollo/client";
import { refreshClient } from "../refreshClient";
import { REFRESH_TOKEN_MUTATION } from "../mutations/mutation";

export const errorLink = new ErrorLink(({ error, operation, forward }) => {
  if (CombinedGraphQLErrors.is(error)) {
    const unauthenticated = error.errors.find(
      (err) => err.extensions?.code === "UNAUTHENTICATED"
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
