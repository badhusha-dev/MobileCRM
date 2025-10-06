import React from 'react';
import { View, ScrollView, StyleSheet, RefreshControl } from 'react-native';
import { Card, Title, Paragraph, ActivityIndicator } from 'react-native-paper';
import { useSubscription } from '@apollo/client';
import { SUBSCRIBE_DASHBOARD } from '../graphql/dashboard';

export default function DashboardScreen() {
  const { data, loading, refetch } = useSubscription(SUBSCRIBE_DASHBOARD);
  const [refreshing, setRefreshing] = React.useState(false);

  const onRefresh = React.useCallback(async () => {
    setRefreshing(true);
    if (refetch) {
      await refetch();
    }
    setRefreshing(false);
  }, [refetch]);

  if (loading && !data) {
    return (
      <View style={styles.centered}>
        <ActivityIndicator size="large" />
      </View>
    );
  }

  const totalCustomers = data?.customers_aggregate?.aggregate?.count || 0;
  const activeLeads = data?.leads_aggregate?.aggregate?.count || 0;
  const pipelineValue = data?.opportunities_aggregate?.aggregate?.sum?.value || 0;
  const recentActivities = data?.activities || [];

  return (
    <ScrollView
      style={styles.container}
      refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
    >
      <View style={styles.statsContainer}>
        <Card style={styles.statCard}>
          <Card.Content>
            <Title style={styles.statNumber}>{totalCustomers}</Title>
            <Paragraph>Total Customers</Paragraph>
          </Card.Content>
        </Card>

        <Card style={styles.statCard}>
          <Card.Content>
            <Title style={styles.statNumber}>{activeLeads}</Title>
            <Paragraph>Active Leads</Paragraph>
          </Card.Content>
        </Card>

        <Card style={styles.statCard}>
          <Card.Content>
            <Title style={styles.statNumber}>${pipelineValue.toLocaleString()}</Title>
            <Paragraph>Pipeline Value</Paragraph>
          </Card.Content>
        </Card>

        <Card style={styles.statCard}>
          <Card.Content>
            <Title style={styles.statNumber}>{recentActivities.length}</Title>
            <Paragraph>Recent Activities</Paragraph>
          </Card.Content>
        </Card>
      </View>

      <Card style={styles.card}>
        <Card.Content>
          <Title>Recent Activities</Title>
          {recentActivities.map((activity: any) => (
            <View key={activity.id} style={styles.activityItem}>
              <Paragraph>
                {activity.type.toUpperCase()}: {activity.subject}
              </Paragraph>
              <Paragraph style={styles.activityDate}>
                {new Date(activity.scheduled_at).toLocaleDateString()}
              </Paragraph>
            </View>
          ))}
          {recentActivities.length === 0 && (
            <Paragraph>No recent activities</Paragraph>
          )}
        </Card.Content>
      </Card>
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
  statsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    padding: 10,
  },
  statCard: {
    width: '48%',
    margin: '1%',
    marginBottom: 10,
  },
  statNumber: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#6200ee',
  },
  card: {
    margin: 10,
  },
  activityItem: {
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
  },
  activityDate: {
    fontSize: 12,
    color: '#666',
    marginTop: 4,
  },
});
