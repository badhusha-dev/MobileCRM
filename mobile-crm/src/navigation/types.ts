import { NavigatorScreenParams } from '@react-navigation/native';

export type RootStackParamList = {
  Auth: undefined;
  Main: NavigatorScreenParams<MainTabParamList>;
  CustomerDetail: { id: string };
  LeadDetail: { id: string };
  OpportunityDetail: { id: string };
  ActivityDetail: { id: string };
  AddCustomer: undefined;
  EditCustomer: { id: string };
  AddLead: undefined;
  EditLead: { id: string };
  AddOpportunity: undefined;
  EditOpportunity: { id: string };
  AddActivity: undefined;
};

export type MainTabParamList = {
  Dashboard: undefined;
  Customers: undefined;
  Leads: undefined;
  Opportunities: undefined;
  Activities: undefined;
  Profile: undefined;
};
