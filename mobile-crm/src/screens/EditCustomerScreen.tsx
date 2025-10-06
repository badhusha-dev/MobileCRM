import React, { useState } from 'react';
import { View, ScrollView, StyleSheet, KeyboardAvoidingView, Platform } from 'react-native';
import { TextInput, Button, Card, HelperText, ActivityIndicator } from 'react-native-paper';
import { useQuery, useMutation } from '@apollo/client';
import { useRoute, useNavigation, RouteProp } from '@react-navigation/native';
import { GET_CUSTOMER, UPDATE_CUSTOMER } from '../graphql/customers';
import { RootStackParamList } from '../navigation/types';

type RouteParams = RouteProp<RootStackParamList, 'EditCustomer'>;

export default function EditCustomerScreen() {
  const route = useRoute<RouteParams>();
  const navigation = useNavigation();
  const [error, setError] = useState('');

  const { data, loading: queryLoading } = useQuery(GET_CUSTOMER, {
    variables: { id: route.params.id },
  });

  const customer = data?.customers_by_pk;

  const [name, setName] = useState(customer?.name || '');
  const [email, setEmail] = useState(customer?.email || '');
  const [phone, setPhone] = useState(customer?.phone || '');
  const [company, setCompany] = useState(customer?.company || '');

  React.useEffect(() => {
    if (customer) {
      setName(customer.name);
      setEmail(customer.email);
      setPhone(customer.phone || '');
      setCompany(customer.company || '');
    }
  }, [customer]);

  const [updateCustomer, { loading: updating }] = useMutation(UPDATE_CUSTOMER, {
    onCompleted: () => navigation.goBack(),
    onError: (err) => setError(err.message),
  });

  const handleSubmit = () => {
    if (!name || !email) {
      setError('Name and email are required');
      return;
    }

    updateCustomer({
      variables: {
        id: route.params.id,
        set: {
          name,
          email,
          phone,
          company,
        },
      },
    });
  };

  if (queryLoading) {
    return (
      <View style={styles.centered}>
        <ActivityIndicator size="large" />
      </View>
    );
  }

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={styles.container}
    >
      <ScrollView>
        <Card style={styles.card}>
          <Card.Content>
            <TextInput
              label="Name *"
              value={name}
              onChangeText={setName}
              mode="outlined"
              style={styles.input}
            />

            <TextInput
              label="Email *"
              value={email}
              onChangeText={setEmail}
              mode="outlined"
              keyboardType="email-address"
              autoCapitalize="none"
              style={styles.input}
            />

            <TextInput
              label="Phone"
              value={phone}
              onChangeText={setPhone}
              mode="outlined"
              keyboardType="phone-pad"
              style={styles.input}
            />

            <TextInput
              label="Company"
              value={company}
              onChangeText={setCompany}
              mode="outlined"
              style={styles.input}
            />

            {error ? <HelperText type="error" visible={!!error}>{error}</HelperText> : null}

            <Button
              mode="contained"
              onPress={handleSubmit}
              loading={updating}
              disabled={updating}
              style={styles.button}
            >
              Update Customer
            </Button>

            <Button
              mode="outlined"
              onPress={() => navigation.goBack()}
              disabled={updating}
              style={styles.button}
            >
              Cancel
            </Button>
          </Card.Content>
        </Card>
      </ScrollView>
    </KeyboardAvoidingView>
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
  input: {
    marginBottom: 15,
  },
  button: {
    marginTop: 10,
  },
});
