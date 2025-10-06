# Mobile CRM - React Native App

A complete React Native mobile CRM application built with Expo and TypeScript that connects to a Hasura GraphQL backend.

## Features

### Core Functionality
- **Authentication**: JWT-based login with role-based access control
- **Dashboard**: Real-time statistics and recent activities
- **Customers**: Full CRUD operations with search and pagination
- **Leads**: Stage-based workflow (New, Contacted, Qualified, Lost) with real-time updates
- **Opportunities**: Pipeline management with value tracking
- **Activities**: Create and track calls, meetings, and emails
- **Profile**: User information and settings

### Technical Features
- Real-time updates using GraphQL subscriptions
- Apollo Client for GraphQL integration
- Offline caching and optimistic UI updates
- Role-based UI visibility (sales_rep, manager, admin)
- Bottom tab + stack navigation
- Pull-to-refresh and infinite scroll
- Clean Material Design UI with React Native Paper

## Project Structure

```
mobile-crm/
├── src/
│   ├── components/        # Reusable UI components
│   ├── screens/          # Screen components
│   │   ├── AuthScreen.tsx
│   │   ├── DashboardScreen.tsx
│   │   ├── CustomersScreen.tsx
│   │   ├── LeadsScreen.tsx
│   │   ├── OpportunitiesScreen.tsx
│   │   ├── ActivitiesScreen.tsx
│   │   └── ProfileScreen.tsx
│   ├── navigation/       # Navigation configuration
│   │   ├── AppNavigator.tsx
│   │   ├── MainNavigator.tsx
│   │   └── types.ts
│   ├── graphql/          # GraphQL queries, mutations, subscriptions
│   │   ├── customers.ts
│   │   ├── leads.ts
│   │   ├── opportunities.ts
│   │   ├── activities.ts
│   │   └── dashboard.ts
│   ├── hooks/            # Custom React hooks
│   │   └── useAuth.tsx
│   ├── services/         # Business logic services
│   │   ├── apollo.service.ts
│   │   └── auth.service.ts
│   ├── utils/            # Utility functions
│   │   └── permissions.ts
│   └── types/            # TypeScript type definitions
│       └── index.ts
├── App.tsx              # Root application component
├── package.json
└── .env                 # Environment variables (not committed)
```

## Setup Instructions

### Prerequisites
- Node.js (v20+)
- npm or yarn
- Expo Go app on your mobile device (iOS/Android)
- Hasura GraphQL instance

### Installation

1. Clone and navigate to the project:
```bash
cd mobile-crm
```

2. Install dependencies:
```bash
npm install
```

3. Configure environment variables:

Copy `.env.example` to `.env`:
```bash
cp .env.example .env
```

Update the `.env` file with your Hasura configuration:
```env
EXPO_PUBLIC_HASURA_URL=https://your-hasura-instance.hasura.app/v1/graphql
EXPO_PUBLIC_HASURA_ADMIN_SECRET=your-admin-secret-here
```

### Running the App

#### For Mobile Development (Recommended)

Start the Expo development server:
```bash
npm start
```

Then:
1. Install **Expo Go** app on your iOS or Android device
2. Scan the QR code displayed in the terminal
3. The app will load on your device

#### For iOS Simulator (macOS only)

```bash
npm run ios
```

#### For Android Emulator

```bash
npm run android
```

#### For Web (Limited Support)

```bash
npm run web
```

Note: Web version has compatibility limitations with some React Native dependencies.

## Authentication Setup

### Development Mode (Current)

The app is configured for development with the Hasura admin secret for easy testing:
- Uses `x-hasura-admin-secret` header
- Mock JWT tokens for session management
- All users can access all features

### Production Mode Setup

For production deployment, you need to:

1. **Set up a proper authentication server** that:
   - Validates user credentials (email/password)
   - Issues real JWT tokens with Hasura claims
   - Example using Hasura Auth webhook or Firebase Auth

2. **Update Apollo Client configuration** in `src/services/apollo.service.ts`:
   - Remove admin secret from client
   - Use JWT tokens from authentication server
   - Configure token refresh logic

3. **Update environment variables**:
```env
EXPO_PUBLIC_HASURA_URL=https://your-hasura-instance.hasura.app/v1/graphql
EXPO_PUBLIC_AUTH_SERVER_URL=https://your-auth-server.com
# Remove EXPO_PUBLIC_HASURA_ADMIN_SECRET
```

4. **Update Hasura permissions**:
   - Configure role-based permissions in Hasura console
   - Set up JWT secret in Hasura environment
   - Configure table permissions for each role

## GraphQL Schema Requirements

The app expects these Hasura tables:

### users
```graphql
id: uuid
email: String
name: String
role: String  # 'sales_rep', 'manager', or 'admin'
```

### customers
```graphql
id: uuid
name: String
email: String
phone: String
company: String
created_at: timestamp
updated_at: timestamp
```

### leads
```graphql
id: uuid
name: String
email: String
phone: String
company: String
stage: String  # 'New', 'Contacted', 'Qualified', 'Lost'
assigned_to: uuid  # references users(id)
created_at: timestamp
updated_at: timestamp
```

### opportunities
```graphql
id: uuid
name: String
value: numeric
stage: String
customer_id: uuid  # references customers(id)
close_date: timestamp
created_at: timestamp
updated_at: timestamp
```

### activities
```graphql
id: uuid
type: String  # 'call', 'meeting', 'email'
subject: String
description: String
customer_id: uuid  # references customers(id) [optional]
lead_id: uuid  # references leads(id) [optional]
scheduled_at: timestamp
completed: Boolean
created_by: uuid  # references users(id)
created_at: timestamp
updated_at: timestamp
```

## Role-Based Permissions

### Sales Rep
- View own leads and customers
- Create/edit customers
- Create/edit own activities
- View own opportunities

### Manager
- View all leads and customers
- Assign leads to team members
- Create/edit all activities
- View analytics dashboard
- Full CRUD on opportunities

### Admin
- Full access to all features
- Delete customers
- Manage users
- System configuration

## Push Notifications (Optional)

To enable push notifications for lead assignments:

1. Get Expo Push Token:
```bash
expo push:token
```

2. Set up Hasura event trigger:
```yaml
table: leads
trigger: on INSERT
webhook: https://your-serverless-function.com/notify
```

3. Configure webhook to call Expo Push API:
```javascript
// Example serverless function
const { Expo } = require('expo-server-sdk');
const expo = new Expo();

exports.handler = async (event) => {
  const { assigned_to } = event.event.data.new;
  // Get user's push token and send notification
  await expo.sendPushNotificationsAsync([{
    to: userPushToken,
    title: 'New Lead Assigned',
    body: 'You have been assigned a new lead'
  }]);
};
```

## Troubleshooting

### App won't connect to Hasura
- Verify Hasura URL in `.env` file
- Check network connectivity
- Ensure Hasura instance is running

### GraphQL errors
- Verify table schema matches requirements
- Check Hasura permissions for your role
- Review GraphQL queries in browser dev tools

### Metro bundler issues
```bash
# Clear cache and restart
npx expo start --clear
```

## Development Scripts

- `npm start` - Start Expo development server
- `npm run android` - Run on Android emulator
- `npm run ios` - Run on iOS simulator (macOS only)
- `npm run web` - Run web version

## Technologies Used

- **React Native** - Mobile framework
- **Expo** - Development platform
- **TypeScript** - Type safety
- **Apollo Client** - GraphQL client
- **React Navigation** - Navigation library
- **React Native Paper** - UI components
- **AsyncStorage** - Local storage
- **GraphQL** - API query language
- **Hasura** - GraphQL backend

## Next Steps

### MVP Complete ✓
- [x] Authentication and role-based access
- [x] All core CRM screens
- [x] Real-time GraphQL subscriptions
- [x] CRUD operations
- [x] Navigation structure

### Future Enhancements
- [ ] Expo push notifications implementation
- [ ] Charts and analytics visualizations (victory-native)
- [ ] CSV export functionality
- [ ] Dark theme support
- [ ] Onboarding walkthrough
- [ ] Offline sync strategy
- [ ] Unit and integration tests
- [ ] GraphQL code generation for type safety
- [ ] Production authentication setup

## License

MIT
