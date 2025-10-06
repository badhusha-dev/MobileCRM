import React, { useState, useContext } from 'react';
import { View, FlatList, StyleSheet, RefreshControl } from 'react-native';
import { Searchbar, FAB, Card, Title, Paragraph, ActivityIndicator, IconButton } from 'react-native-paper';
import { useQuery } from '@apollo/client';
import { useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { GET_CUSTOMERS } from '../graphql/customers';
import { RootStackParamList } from '../navigation/types';
import { AuthContext } from '../navigation/AppNavigator';
import { canCreateCustomer } from '../utils/permissions';
import { Customer } from '../types';

type NavigationProp = StackNavigationProp<RootStackParamList>;

export default function CustomersScreen() {
  const [searchQuery, setSearchQuery] = useState('');
  const [page, setPage] = useState(0);
  const pageSize = 20;

  const navigation = useNavigation<NavigationProp>();
  const { user } = useContext(AuthContext);

  const { data, loading, refetch, fetchMore } = useQuery(GET_CUSTOMERS, {
    variables: {
      limit: pageSize,
      offset: page * pageSize,
      search: searchQuery ? `%${searchQuery}%` : '%%',
    },
  });

  const customers = data?.customers || [];
  const totalCount = data?.customers_aggregate?.aggregate?.count || 0;

  const handleLoadMore = () => {
    if (customers.length < totalCount) {
      fetchMore({
        variables: {
          offset: customers.length,
        },
      });
    }
  };

  const renderCustomer = ({ item }: { item: Customer }) => (
    <Card
      style={styles.card}
      onPress={() => navigation.navigate('CustomerDetail', { id: item.id })}
    >
      <Card.Content>
        <View style={styles.cardHeader}>
          <View style={styles.cardContent}>
            <Title>{item.name}</Title>
            <Paragraph>{item.company}</Paragraph>
            <Paragraph>{item.email}</Paragraph>
            <Paragraph>{item.phone}</Paragraph>
          </View>
          <IconButton
            icon="chevron-right"
            size={24}
            onPress={() => navigation.navigate('CustomerDetail', { id: item.id })}
          />
        </View>
      </Card.Content>
    </Card>
  );

  return (
    <View style={styles.container}>
      <Searchbar
        placeholder="Search customers..."
        onChangeText={setSearchQuery}
        value={searchQuery}
        style={styles.searchbar}
      />

      {loading && customers.length === 0 ? (
        <View style={styles.centered}>
          <ActivityIndicator size="large" />
        </View>
      ) : (
        <FlatList
          data={customers}
          renderItem={renderCustomer}
          keyExtractor={(item) => item.id}
          onEndReached={handleLoadMore}
          onEndReachedThreshold={0.5}
          refreshControl={<RefreshControl refreshing={loading} onRefresh={refetch} />}
          ListEmptyComponent={
            <View style={styles.centered}>
              <Paragraph>No customers found</Paragraph>
            </View>
          }
        />
      )}

      {user && canCreateCustomer(user.role) && (
        <FAB
          icon="plus"
          style={styles.fab}
          onPress={() => navigation.navigate('AddCustomer')}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  searchbar: {
    margin: 10,
  },
  card: {
    margin: 10,
    marginTop: 5,
    marginBottom: 5,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  cardContent: {
    flex: 1,
  },
  centered: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  fab: {
    position: 'absolute',
    margin: 16,
    right: 0,
    bottom: 0,
    backgroundColor: '#6200ee',
  },
});
