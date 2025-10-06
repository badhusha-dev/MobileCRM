import React, { useState } from 'react';
import { View, FlatList, StyleSheet, RefreshControl } from 'react-native';
import { FAB, Card, Title, Paragraph, Chip, ActivityIndicator } from 'react-native-paper';
import { useQuery } from '@apollo/client';
import { useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { GET_ACTIVITIES } from '../graphql/activities';
import { RootStackParamList } from '../navigation/types';
import { Activity } from '../types';

type NavigationProp = StackNavigationProp<RootStackParamList>;

export default function ActivitiesScreen() {
  const [page, setPage] = useState(0);
  const pageSize = 20;
  const navigation = useNavigation<NavigationProp>();

  const { data, loading, refetch, fetchMore } = useQuery(GET_ACTIVITIES, {
    variables: {
      limit: pageSize,
      offset: page * pageSize,
    },
  });

  const activities = data?.activities || [];

  const handleLoadMore = () => {
    fetchMore({
      variables: {
        offset: activities.length,
      },
    });
  };

  const getActivityColor = (type: string) => {
    switch (type) {
      case 'call':
        return '#2196F3';
      case 'meeting':
        return '#4CAF50';
      case 'email':
        return '#FF9800';
      default:
        return '#9E9E9E';
    }
  };

  const renderActivity = ({ item }: { item: Activity }) => (
    <Card
      style={styles.card}
      onPress={() => navigation.navigate('ActivityDetail', { id: item.id })}
    >
      <Card.Content>
        <View style={styles.cardHeader}>
          <Chip
            mode="flat"
            style={{ backgroundColor: getActivityColor(item.type) }}
            textStyle={{ color: 'white' }}
          >
            {item.type.toUpperCase()}
          </Chip>
          {item.completed && (
            <Chip mode="outlined" icon="check">Completed</Chip>
          )}
        </View>
        <Title>{item.subject}</Title>
        <Paragraph>{item.description}</Paragraph>
        {item.customer && (
          <Paragraph style={styles.related}>
            Customer: {item.customer.name}
          </Paragraph>
        )}
        {item.lead && (
          <Paragraph style={styles.related}>
            Lead: {item.lead.name}
          </Paragraph>
        )}
        <Paragraph style={styles.date}>
          {new Date(item.scheduled_at).toLocaleString()}
        </Paragraph>
      </Card.Content>
    </Card>
  );

  return (
    <View style={styles.container}>
      {loading && activities.length === 0 ? (
        <View style={styles.centered}>
          <ActivityIndicator size="large" />
        </View>
      ) : (
        <FlatList
          data={activities}
          renderItem={renderActivity}
          keyExtractor={(item) => item.id}
          onEndReached={handleLoadMore}
          onEndReachedThreshold={0.5}
          refreshControl={<RefreshControl refreshing={loading} onRefresh={refetch} />}
          ListEmptyComponent={
            <View style={styles.centered}>
              <Paragraph>No activities found</Paragraph>
            </View>
          }
        />
      )}

      <FAB
        icon="plus"
        style={styles.fab}
        onPress={() => navigation.navigate('AddActivity')}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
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
    marginBottom: 10,
  },
  related: {
    marginTop: 5,
    fontStyle: 'italic',
    color: '#666',
  },
  date: {
    fontSize: 12,
    color: '#666',
    marginTop: 5,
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
