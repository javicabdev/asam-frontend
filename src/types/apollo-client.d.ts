import '@apollo/client'

// Apollo Client 4 requires declaring the errorPolicy set in defaultOptions
// (src/lib/apollo/client.ts) so hook and result types reflect it.
declare module '@apollo/client' {
  export namespace ApolloClient {
    export namespace DeclareDefaultOptions {
      interface WatchQuery {
        errorPolicy: 'all'
      }
      interface Query {
        errorPolicy: 'all'
      }
    }
  }
}
