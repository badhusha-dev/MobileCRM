import React, { useState, useContext } from 'react';
import { View, ScrollView, StyleSheet } from 'react-native';
import { FAB, Card, Title, Paragraph, Chip, ActivityIndicator, SegmentedButtons } from 'react-native-paper';
import { useQuery } from '@apollo/client';
import { useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { GET_OPPORTUNITIES } from '../graphql/opportunities';
import { RootStackParamList } from '../navigation/types';
import { AuthContext } from '../navigation/AppNavigator';
import { canManageOpportunities } from '../utils/permissions';
import { Opportunity, OpportunityStage } from '../types';

type NavigationProp = StackNavigationProp<RootStackParamList>;

export default function OpportunitiesScreen() {
  const [selectedStage, setSelectedStage] = useState<OpportunityStage | undefined>(undefined);
  const navigation = useNavigation<NavigationProp>();
  const { user } = useContext(AuthContext);

  const { data, loading, refetch } = useQuery(GET_OPPORTUNITIES, {
    variables: { stage: selectedStage },
  });

  const opportunities = data?.opportunities || [];
  const totalValue = data?.opportunities_aggregate?.aggregate?.sum?.value || 0;

  const renderOpportunity = (item: Opportunity) => (
    <Card
      key={item.id}
      style={styles.card}
      onPress={() => navigation.navigate('OpportunityDetail', { id: item.id })}
    >
      <Card.Content>
        <View style={styles.cardHeader}>
          <Title>{item.name}</Title>
          <Chip mode="outlined">{item.stage}</Chip>
        </View>
        <Paragraph style={styles.value}>${item.value.toLocaleString()}</Paragraph>
        {item.customer && <Paragraph>{item.customer.name} - {item.customer.company}</Paragraph>}
        <Paragraph style={styles.date}>
          Close Date: {new Date(item.close_date).toLocaleDateString()}
        </Paragraph>
      </Card.Content>
    </Card>
  );

  return (
    <View style={styles.container}>
      <Card style={styles.totalCard}>
        <Card.Content>
          <Title style={styles.totalValue}>${totalValue.toLocaleString()}</Title>
          <Paragraph>Total Pipeline Value</Paragraph>
        </Card.Content>
      </Card>

      <SegmentedButtons
        value={selectedStage || 'All'}
        onValueChange={(value) => setSelectedStage(value === 'All' ? undefined : value as OpportunityStage)}
        buttons={[
          { value: 'All', label: 'All' },
          { value: 'Prospecting', label: 'Prospect' },
          { value: 'Proposal', label: 'Proposal' },
          { value: 'Negotiation', label: 'Negotiate' },
        ]}
        style={styles.segmentedButtons}
      />

      {loading ? (
        <View style={styles.centered}>
          <ActivityIndicator size="large" />
        </View>
      ) : (
        <ScrollView style={styles.scrollView}>
          {opportunities.map(renderOpportunity)}
          {opportunities.length === 0 && (
            <View style={styles.centered}>
              <Paragraph>No opportunities found</Paragraph>
            </View>
          )}
        </ScrollView>
      )}

      {user && canManageOpportunities(user.role) && (
        <FAB
          icon="plus"
          style={styles.fab}
          onPress={() => navigation.navigate('AddOpportunity')}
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
  totalCard: {
    margin: 10,
    backgroundColor: '#6200ee',
  },
  totalValue: {
    fontSize: 32,
    fontWeight: 'bold',
    color: 'white',
  },
  segmentedButtons: {
    margin: 10,
  },
  scrollView: {
    flex: 1,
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
  value: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#4CAF50',
    marginBottom: 5,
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
