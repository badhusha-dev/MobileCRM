import AsyncStorage from '@react-native-async-storage/async-storage';
import { User } from '../types';

const TOKEN_KEY = '@crm_token';
const USER_KEY = '@crm_user';

export const authService = {
  async saveToken(token: string): Promise<void> {
    await AsyncStorage.setItem(TOKEN_KEY, token);
  },

  async getToken(): Promise<string | null> {
    return await AsyncStorage.getItem(TOKEN_KEY);
  },

  async saveUser(user: User): Promise<void> {
    await AsyncStorage.setItem(USER_KEY, JSON.stringify(user));
  },

  async getUser(): Promise<User | null> {
    const userStr = await AsyncStorage.getItem(USER_KEY);
    return userStr ? JSON.parse(userStr) : null;
  },

  async clearAuth(): Promise<void> {
    await AsyncStorage.multiRemove([TOKEN_KEY, USER_KEY]);
  },

  async login(email: string, password: string, hasuraUrl: string, adminSecret?: string): Promise<{ token: string; user: User }> {
    const headers: Record<string, string> = {
      'Content-Type': 'application/json',
    };

    if (adminSecret) {
      headers['x-hasura-admin-secret'] = adminSecret;
    }

    const query = `
      query Login($email: String!, $password: String!) {
        users(where: {email: {_eq: $email}}, limit: 1) {
          id
          email
          name
          role
        }
      }
    `;

    const response = await fetch(hasuraUrl, {
      method: 'POST',
      headers,
      body: JSON.stringify({
        query,
        variables: { email, password },
      }),
    });

    const { data, errors } = await response.json();

    if (errors || !data?.users?.length) {
      throw new Error('Invalid credentials');
    }

    const user = data.users[0];
    const mockToken = `mock_jwt_${user.id}`;

    await this.saveToken(mockToken);
    await this.saveUser(user);

    return { token: mockToken, user };
  },
};
