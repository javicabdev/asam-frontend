import { CombinedGraphQLErrors, ServerError, ServerParseError } from '@apollo/client'
import type { GraphQLFormattedError } from 'graphql'

/**
 * GraphQL errors carried by an Apollo Client error, or an empty list.
 * Replaces Apollo Client 3's `ApolloError.graphQLErrors`.
 */
export const getGraphQLErrors = (error: unknown): readonly GraphQLFormattedError[] =>
  CombinedGraphQLErrors.is(error) ? error.errors : []

/**
 * True when the request failed before a GraphQL response was received
 * (HTTP error status, unparsable body or fetch failure).
 * Replaces Apollo Client 3's `ApolloError.networkError`.
 */
export const isNetworkError = (error: unknown): boolean =>
  ServerError.is(error) || ServerParseError.is(error) || error instanceof TypeError

/**
 * True when the request never reached the server (no connection): `fetch`
 * rejects with a TypeError. An HTTP error status is an answer, not this.
 */
export const isConnectionFailure = (error: unknown): boolean => error instanceof TypeError
