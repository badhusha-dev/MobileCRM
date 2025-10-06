import React, { useState, useContext } from 'react';
import { View, ScrollView, StyleSheet, KeyboardAvoidingView, Platform } from 'react-native';
import { TextInput, Button, Card, HelperText, SegmentedButtons } from 'react-native-paper';
import { useMutation } from '@apollo/client';
import { useNavigation } from '@react-navigation/native';
import { INSERT_ACTIVITY, GET_ACTIVITIES } from '../graphql/activities';
import { AuthContext } from '../navigation/AppNavigator';
import { ActivityType } from '../types';

export default function AddActivityScreen() {
  const navigation = useNavigation();
  const { user } = useContext(AuthContext);
  const [type, setType] = useState<ActivityType>('call');
  const [subject, setSubject] = useState('');
  const [description, setDescription] = useState('');
  const [error, setError] = useState('');

  const [insertActivity, { loading }] = useMutation(INSERT_ACTIVITY, {
    refetchQueries: [{ query: GET_ACTIVITIES, variables: { limit: 20, offset: 0 } }],
    onCompleted: () => navigation.goBack(),
    onError: (err) => setError(err.message),
  });

  const handleSubmit = () => {
    if (!subject) {
      setError('Subject is required');
      return;
    }

    if (!user) {
      setError('User not authenticated');
      return;
    }

    insertActivity({
      variables: {
        object: {
          type,
          subject,
          description,
          created_by: user.id,
          scheduled_at: new Date().toISOString(),
          completed: false,
        },
      },
    });
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={styles.container}
    >
      <ScrollView>
        <Card style={styles.card}>
          <Card.Content>
            <SegmentedButtons
              value={type}
              onValueChange={(value) => setType(value as ActivityType)}
              buttons={[
                { value: 'call', label: 'Call' },
                { value: 'meeting', label: 'Meeting' },
                { value: 'email', label: 'Email' },
              ]}
              style={styles.segmented}
            />

            <TextInput
              label="Subject *"
              value={subject}
              onChangeText={setSubject}
              mode="outlined"
              style={styles.input}
            />

            <TextInput
              label="Description"
              value={description}
              onChangeText={setDescription}
              mode="outlined"
              multiline
              numberOfLines={4}
              style={styles.input}
            />

            {error ? <HelperText type="error" visible={!!error}>{error}</HelperText> : null}

            <Button
              mode="contained"
              onPress={handleSubmit}
              loading={loading}
              disabled={loading}
              style={styles.button}
            >
              Add Activity
            </Button>

            <Button
              mode="outlined"
              onPress={() => navigation.goBack()}
              disabled={loading}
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
  card: {
    margin: 10,
  },
  segmented: {
    marginBottom: 15,
  },
  input: {
    marginBottom: 15,
  },
  button: {
    marginTop: 10,
  },
});
