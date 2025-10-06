import React, { useContext } from 'react';
import { View, ScrollView, StyleSheet } from 'react-native';
import { Card, Title, Paragraph, Button, ActivityIndicator, Chip } from 'react-native-paper';
import { useQuery, useMutation } from '@apollo/client';
import { useRoute, useNavigation, RouteProp } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { GET_CUSTOMER, DELETE_CUSTOMER, GET_CUSTOMERS } from '../graphql/customers';
import { RootStackParamList } from '../navigation/types';
import { AuthContext } from '../navigation/AppNavigator';
import { canDeleteCustomer, canEditCustomer } from '../utils/permissions';

type RouteParams = RouteProp<RootStackParamList, 'CustomerDetail'>;
type NavigationProp = StackNavigationProp<RootStackParamList, 'CustomerDetail'>;

export default function CustomerDetailScreen() {
  const route = useRoute<RouteParams>();
  const navigation = useNavigation<NavigationProp>();
  const { user } = useContext(AuthContext);

  const { data, loading } = useQuery(GET_CUSTOMER, {
    variables: { id: route.params.id },
  });

  const [deleteCustomer, { loading: deleting }] = useMutation(DELETE_CUSTOMER, {
    refetchQueries: [{ query: GET_CUSTOMERS, variables: { limit: 20, offset: 0, search: '%%' } }],
    onCompleted: () => navigation.goBack(),
  });

  const customer = data?.customers_by_pk;

  if (loading) {
    return (
      <View style={styles.centered}>
        <ActivityIndicator size="large" />
      </View>
    );
  }

  if (!customer) {
    return (
      <View style={styles.centered}>
        <Paragraph>Customer not found</Paragraph>
      </View>
    );
  }

  const handleDelete = () => {
    if (user && canDeleteCustomer(user.role)) {
      deleteCustomer({ variables: { id: customer.id } });
    }
  };

  return (
    <ScrollView style={styles.container}>
      <Card style={styles.card}>
        <Card.Content>
          <Title>{customer.name}</Title>
          <Paragraph style={styles.company}>{customer.company}</Paragraph>
          <Paragraph style={styles.info}>{customer.email}</Paragraph>
          <Paragraph style={styles.info}>{customer.phone}</Paragraph>
          <Paragraph style={styles.date}>
            Created: {new Date(customer.created_at).toLocaleDateString()}
          </Paragraph>
        </Card.Content>
      </Card>

      {customer.opportunities && customer.opportunities.length > 0 && (
        <Card style={styles.card}>
          <Card.Content>
            <Title>Opportunities</Title>
            {customer.opportunities.map((opp: any) => (
              <View key={opp.id} style={styles.item}>
                <Paragraph>{opp.name}</Paragraph>
                <Paragraph style={styles.value}>${opp.value.toLocaleString()}</Paragraph>
                <Chip mode="outlined">{opp.stage}</Chip>
              </View>
            ))}
          </Card.Content>
        </Card>
      )}

      {customer.activities && customer.activities.length > 0 && (
        <Card style={styles.card}>
          <Card.Content>
            <Title>Recent Activities</Title>
            {customer.activities.map((activity: any) => (
              <View key={activity.id} style={styles.item}>
                <Paragraph>{activity.type.toUpperCase()}: {activity.subject}</Paragraph>
                <Paragraph style={styles.date}>
                  {new Date(activity.scheduled_at).toLocaleDateString()}
                </Paragraph>
              </View>
            ))}
          </Card.Content>
        </Card>
      )}

      {user && canEditCustomer(user.role) && (
        <Button
          mode="contained"
          onPress={() => navigation.navigate('EditCustomer', { id: customer.id })}
          style={styles.button}
        >
          Edit Customer
        </Button>
      )}

      {user && canDeleteCustomer(user.role) && (
        <Button
          mode="outlined"
          onPress={handleDelete}
          loading={deleting}
          disabled={deleting}
          style={styles.deleteButton}
          textColor="#F44336"
        >
          Delete Customer
        </Button>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  centered: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  card: {
    margin: 10,
  },
  company: {
    fontSize: 18,
    color: '#666',
    marginTop: 5,
  },
  info: {
    marginTop: 5,
  },
  date: {
    fontSize: 12,
    color: '#666',
    marginTop: 10,
  },
  item: {
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
  },
  value: {
    fontWeight: 'bold',
    color: '#4CAF50',
  },
  button: {
    margin: 10,
  },
  deleteButton: {
    margin: 10,
    borderColor: '#F44336',
  },
});
