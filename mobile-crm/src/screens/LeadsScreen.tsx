import React, { useState, useContext } from 'react';
import { View, ScrollView, StyleSheet } from 'react-native';
import { FAB, Card, Title, Paragraph, Chip, ActivityIndicator, SegmentedButtons } from 'react-native-paper';
import { useSubscription } from '@apollo/client';
import { useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { SUBSCRIBE_LEADS } from '../graphql/leads';
import { RootStackParamList } from '../navigation/types';
import { AuthContext } from '../navigation/AppNavigator';
import { canCreateCustomer } from '../utils/permissions';
import { Lead, LeadStage } from '../types';

type NavigationProp = StackNavigationProp<RootStackParamList>;

export default function LeadsScreen() {
  const [selectedStage, setSelectedStage] = useState<LeadStage | undefined>(undefined);
  const navigation = useNavigation<NavigationProp>();
  const { user } = useContext(AuthContext);

  const { data, loading } = useSubscription(SUBSCRIBE_LEADS, {
    variables: { stage: selectedStage },
  });

  const leads = data?.leads || [];

  const getStageColor = (stage: LeadStage) => {
    switch (stage) {
      case 'New':
        return '#2196F3';
      case 'Contacted':
        return '#FF9800';
      case 'Qualified':
        return '#4CAF50';
      case 'Lost':
        return '#F44336';
      default:
        return '#9E9E9E';
    }
  };

  const renderLead = (item: Lead) => (
    <Card
      key={item.id}
      style={styles.card}
      onPress={() => navigation.navigate('LeadDetail', { id: item.id })}
    >
      <Card.Content>
        <View style={styles.cardHeader}>
          <Title>{item.name}</Title>
          <Chip
            mode="flat"
            style={{ backgroundColor: getStageColor(item.stage) }}
            textStyle={{ color: 'white' }}
          >
            {item.stage}
          </Chip>
        </View>
        <Paragraph>{item.company}</Paragraph>
        <Paragraph>{item.email}</Paragraph>
        {item.assigned_user && (
          <Paragraph style={styles.assigned}>
            Assigned to: {item.assigned_user.name}
          </Paragraph>
        )}
      </Card.Content>
    </Card>
  );

  return (
    <View style={styles.container}>
      <SegmentedButtons
        value={selectedStage || 'All'}
        onValueChange={(value) => setSelectedStage(value === 'All' ? undefined : value as LeadStage)}
        buttons={[
          { value: 'All', label: 'All' },
          { value: 'New', label: 'New' },
          { value: 'Contacted', label: 'Contacted' },
          { value: 'Qualified', label: 'Qualified' },
          { value: 'Lost', label: 'Lost' },
        ]}
        style={styles.segmentedButtons}
      />

      {loading ? (
        <View style={styles.centered}>
          <ActivityIndicator size="large" />
        </View>
      ) : (
        <ScrollView style={styles.scrollView}>
          {leads.map(renderLead)}
          {leads.length === 0 && (
            <View style={styles.centered}>
              <Paragraph>No leads found</Paragraph>
            </View>
          )}
        </ScrollView>
      )}

      {user && canCreateCustomer(user.role) && (
        <FAB
          icon="plus"
          style={styles.fab}
          onPress={() => navigation.navigate('AddLead')}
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
  assigned: {
    marginTop: 5,
    fontStyle: 'italic',
    color: '#666',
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
