import { UserRole } from '../types';

export const canCreateCustomer = (role: UserRole): boolean => {
  return ['sales_rep', 'manager', 'admin'].includes(role);
};

export const canEditCustomer = (role: UserRole): boolean => {
  return ['sales_rep', 'manager', 'admin'].includes(role);
};

export const canDeleteCustomer = (role: UserRole): boolean => {
  return ['manager', 'admin'].includes(role);
};

export const canAssignLead = (role: UserRole): boolean => {
  return ['manager', 'admin'].includes(role);
};

export const canViewAllLeads = (role: UserRole): boolean => {
  return ['manager', 'admin'].includes(role);
};

export const canManageOpportunities = (role: UserRole): boolean => {
  return ['sales_rep', 'manager', 'admin'].includes(role);
};

export const canViewAnalytics = (role: UserRole): boolean => {
  return ['manager', 'admin'].includes(role);
};
