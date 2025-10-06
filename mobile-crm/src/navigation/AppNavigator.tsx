import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { RootStackParamList } from './types';
import AuthScreen from '../screens/AuthScreen';
import MainNavigator from './MainNavigator';
import CustomerDetailScreen from '../screens/CustomerDetailScreen';
import LeadDetailScreen from '../screens/LeadDetailScreen';
import OpportunityDetailScreen from '../screens/OpportunityDetailScreen';
import ActivityDetailScreen from '../screens/ActivityDetailScreen';
import AddCustomerScreen from '../screens/AddCustomerScreen';
import EditCustomerScreen from '../screens/EditCustomerScreen';
import AddLeadScreen from '../screens/AddLeadScreen';
import EditLeadScreen from '../screens/EditLeadScreen';
import AddOpportunityScreen from '../screens/AddOpportunityScreen';
import EditOpportunityScreen from '../screens/EditOpportunityScreen';
import AddActivityScreen from '../screens/AddActivityScreen';
import { useAuth } from '../hooks/useAuth';

const Stack = createStackNavigator<RootStackParamList>();

function AppNavigator() {
  const { user, isLoading } = useAuth();

  if (isLoading) {
    return null;
  }

  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        {user === null ? (
          <Stack.Screen name="Auth" component={AuthScreen} />
        ) : (
          <>
            <Stack.Screen name="Main" component={MainNavigator} />
            <Stack.Screen
              name="CustomerDetail"
              component={CustomerDetailScreen}
              options={{ headerShown: true, title: 'Customer Details' }}
            />
            <Stack.Screen
              name="LeadDetail"
              component={LeadDetailScreen}
              options={{ headerShown: true, title: 'Lead Details' }}
            />
            <Stack.Screen
              name="OpportunityDetail"
              component={OpportunityDetailScreen}
              options={{ headerShown: true, title: 'Opportunity Details' }}
            />
            <Stack.Screen
              name="ActivityDetail"
              component={ActivityDetailScreen}
              options={{ headerShown: true, title: 'Activity Details' }}
            />
            <Stack.Screen
              name="AddCustomer"
              component={AddCustomerScreen}
              options={{ headerShown: true, title: 'Add Customer', presentation: 'modal' }}
            />
            <Stack.Screen
              name="EditCustomer"
              component={EditCustomerScreen}
              options={{ headerShown: true, title: 'Edit Customer', presentation: 'modal' }}
            />
            <Stack.Screen
              name="AddLead"
              component={AddLeadScreen}
              options={{ headerShown: true, title: 'Add Lead', presentation: 'modal' }}
            />
            <Stack.Screen
              name="EditLead"
              component={EditLeadScreen}
              options={{ headerShown: true, title: 'Edit Lead', presentation: 'modal' }}
            />
            <Stack.Screen
              name="AddOpportunity"
              component={AddOpportunityScreen}
              options={{ headerShown: true, title: 'Add Opportunity', presentation: 'modal' }}
            />
            <Stack.Screen
              name="EditOpportunity"
              component={EditOpportunityScreen}
              options={{ headerShown: true, title: 'Edit Opportunity', presentation: 'modal' }}
            />
            <Stack.Screen
              name="AddActivity"
              component={AddActivityScreen}
              options={{ headerShown: true, title: 'Add Activity', presentation: 'modal' }}
            />
          </>
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
}

export default AppNavigator;