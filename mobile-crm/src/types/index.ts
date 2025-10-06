export type UserRole = 'sales_rep' | 'manager' | 'admin';

export interface User {
  id: string;
  email: string;
  name: string;
  role: UserRole;
}

export interface AuthState {
  token: string | null;
  user: User | null;
  isAuthenticated: boolean;
}

export interface Customer {
  id: string;
  name: string;
  email: string;
  phone: string;
  company: string;
  created_at: string;
  updated_at: string;
}

export type LeadStage = 'New' | 'Contacted' | 'Qualified' | 'Lost';

export interface Lead {
  id: string;
  name: string;
  email: string;
  phone: string;
  company: string;
  stage: LeadStage;
  assigned_to: string;
  assigned_user?: User;
  created_at: string;
  updated_at: string;
}

export type OpportunityStage = 'Prospecting' | 'Qualification' | 'Proposal' | 'Negotiation' | 'Closed Won' | 'Closed Lost';

export interface Opportunity {
  id: string;
  name: string;
  value: number;
  stage: OpportunityStage;
  customer_id: string;
  customer?: Customer;
  close_date: string;
  created_at: string;
  updated_at: string;
}

export type ActivityType = 'call' | 'meeting' | 'email';

export interface Activity {
  id: string;
  type: ActivityType;
  subject: string;
  description: string;
  customer_id?: string;
  customer?: Customer;
  lead_id?: string;
  lead?: Lead;
  scheduled_at: string;
  completed: boolean;
  created_by: string;
  created_user?: User;
  created_at: string;
  updated_at: string;
}

export interface DashboardStats {
  totalCustomers: number;
  activeLeads: number;
  pipelineValue: number;
  recentActivitiesCount: number;
}
