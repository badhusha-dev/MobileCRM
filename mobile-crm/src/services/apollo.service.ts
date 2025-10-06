import { ApolloClient, InMemoryCache, HttpLink, split } from '@apollo/client';
import { GraphQLWsLink } from '@apollo/client/link/subscriptions';
import { getMainDefinition } from '@apollo/client/utilities';
import { setContext } from '@apollo/client/link/context';
import { createClient } from 'graphql-ws';
import { authService } from './auth.service';

export const createApolloClient = (hasuraUrl: string, adminSecret?: string) => {
  const httpLink = new HttpLink({
    uri: hasuraUrl,
  });

  const wsUrl = hasuraUrl.replace('https://', 'wss://').replace('http://', 'ws://');
  
  const wsLink = new GraphQLWsLink(
    createClient({
      url: wsUrl,
      connectionParams: async () => {
        const token = await authService.getToken();
        const headers: Record<string, string> = {};
        
        if (adminSecret) {
          headers['x-hasura-admin-secret'] = adminSecret;
        } else if (token) {
          headers['Authorization'] = `Bearer ${token}`;
        }
        
        return { headers };
      },
    })
  );

  const authLink = setContext(async (_, { headers }) => {
    const token = await authService.getToken();
    const authHeaders: Record<string, string> = { ...headers };

    if (adminSecret) {
      authHeaders['x-hasura-admin-secret'] = adminSecret;
    } else if (token) {
      authHeaders['Authorization'] = `Bearer ${token}`;
    }

    return { headers: authHeaders };
  });

  const splitLink = split(
    ({ query }) => {
      const definition = getMainDefinition(query);
      return (
        definition.kind === 'OperationDefinition' &&
        definition.operation === 'subscription'
      );
    },
    wsLink,
    authLink.concat(httpLink)
  );

  return new ApolloClient({
    link: splitLink,
    cache: new InMemoryCache(),
    defaultOptions: {
      watchQuery: {
        fetchPolicy: 'cache-and-network',
      },
    },
  });
};
