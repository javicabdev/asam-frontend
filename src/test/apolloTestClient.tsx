import type { ReactNode } from 'react'
import { ApolloClient, ApolloLink, InMemoryCache } from '@apollo/client'
import { ApolloProvider } from '@apollo/client/react'
import type { FormattedExecutionResult } from 'graphql'
import { of, throwError, type Observable } from 'rxjs'

export interface RecordedOperation {
  operationName: string
  variables: Record<string, unknown>
}

type Responder = (operation: RecordedOperation) => FormattedExecutionResult | Error

/**
 * Apollo client for tests: every operation is recorded and answered by
 * `respond`. Returning an Error simulates a failed request (no connection).
 */
export const createApolloTestClient = (respond: Responder) => {
  const operations: RecordedOperation[] = []

  const link = new ApolloLink((operation): Observable<FormattedExecutionResult> => {
    const recorded: RecordedOperation = {
      operationName: operation.operationName ?? '',
      variables: operation.variables,
    }
    operations.push(recorded)

    const response = respond(recorded)
    return response instanceof Error ? throwError(() => response) : of(response)
  })

  const client = new ApolloClient({
    link,
    cache: new InMemoryCache(),
    defaultOptions: { watchQuery: { errorPolicy: 'all' }, query: { errorPolicy: 'all' } },
  })

  const wrapper = ({ children }: { children: ReactNode }) => (
    <ApolloProvider client={client}>{children}</ApolloProvider>
  )

  const variablesOf = (operationName: string) =>
    operations.find((operation) => operation.operationName === operationName)?.variables

  return { client, wrapper, operations, variablesOf }
}
