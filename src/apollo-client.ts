import { ApolloClient, InMemoryCache } from "@apollo/client";
import { GraphQLWsLink } from "@apollo/client/link/subscriptions";
import { createClient } from "graphql-ws";
import { split, HttpLink } from "@apollo/client";
import { getMainDefinition } from "@apollo/client/utilities";
import { onError } from "@apollo/client/link/error";
import { ApolloLink } from "@apollo/client";
import { CONFIG } from "./config";
import { toast } from "sonner";

const wsLink = new GraphQLWsLink(
  createClient({
    url: CONFIG.GRAPHQL_ENDPOINT,
  })
);

const httpLink = new HttpLink({
  uri: CONFIG.GRAPHQL_ENDPOINT,
});

// The split function takes three parameters:
//
// * A function that's called for each operation to execute
// * The Link to use for an operation if the function returns a "truthy" value
// * The Link to use for an operation if the function returns a "falsy" value
const splitLink = split(
  ({ query }) => {
    const definition = getMainDefinition(query);
    return (
      definition.kind === "OperationDefinition" &&
      definition.operation === "subscription"
    );
  },
  wsLink,
  httpLink
);

const errorLink = onError(({ networkError, graphQLErrors }) => {
  if (networkError) {
    console.error("Apollo Network Error:", networkError);
    toast.error("Network error. Please check your internet connection and reload this page.")
  }

  if (graphQLErrors) {
    for (let err of graphQLErrors) {
      console.warn("GraphQL Error:", err);
    }
  }
});

const link = ApolloLink.from([errorLink, splitLink]);

const apollo_client = new ApolloClient({
  link: link,
  // uri: CONFIG.GRAPHQL_ENDPOINT,
  cache: new InMemoryCache(),
  defaultOptions: {
    watchQuery: {
      fetchPolicy: "network-only", // Used for first execution
      nextFetchPolicy: "cache-first", // Used for subsequent executions
    },
  },
});

export default apollo_client;
