import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { ApolloProvider } from '@apollo/client';
import { Provider as PaperProvider } from 'react-native-paper';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import AppNavigator from './src/navigation/AppNavigator';
import { AuthProvider } from './src/hooks/useAuth';
import { createApolloClient } from './src/services/apollo.service';

const hasuraUrl = process.env.EXPO_PUBLIC_HASURA_URL || 'https://my-hasura-instance.hasura.app/v1/graphql';
const adminSecret = process.env.EXPO_PUBLIC_HASURA_ADMIN_SECRET || 'secret123';

const apolloClient = createApolloClient(hasuraUrl, adminSecret);

export default function App() {
  return (
    <ApolloProvider client={apolloClient}>
      <SafeAreaProvider>
        <PaperProvider>
          <AuthProvider>
            <AppNavigator />
            <StatusBar style="auto" />
          </AuthProvider>
        </PaperProvider>
      </SafeAreaProvider>
    </ApolloProvider>
  );
}
