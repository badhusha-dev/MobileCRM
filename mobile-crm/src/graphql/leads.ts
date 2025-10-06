import { gql } from '@apollo/client';

export const GET_LEADS = gql`
  query GetLeads($stage: String) {
    leads(
      where: { stage: { _eq: $stage } }
      order_by: { created_at: desc }
    ) {
      id
      name
      email
      phone
      company
      stage
      assigned_to
      assigned_user {
        id
        name
        email
      }
      created_at
      updated_at
    }
  }
`;

export const SUBSCRIBE_LEADS = gql`
  subscription SubscribeLeads($stage: String) {
    leads(
      where: { stage: { _eq: $stage } }
      order_by: { created_at: desc }
    ) {
      id
      name
      email
      phone
      company
      stage
      assigned_to
      assigned_user {
        id
        name
        email
      }
      created_at
      updated_at
    }
  }
`;

export const INSERT_LEAD = gql`
  mutation InsertLead($object: leads_insert_input!) {
    insert_leads_one(object: $object) {
      id
      name
      email
      phone
      company
      stage
      assigned_to
      created_at
      updated_at
    }
  }
`;

export const UPDATE_LEAD = gql`
  mutation UpdateLead($id: uuid!, $set: leads_set_input!) {
    update_leads_by_pk(pk_columns: { id: $id }, _set: $set) {
      id
      name
      email
      phone
      company
      stage
      assigned_to
      updated_at
    }
  }
`;

export const DELETE_LEAD = gql`
  mutation DeleteLead($id: uuid!) {
    delete_leads_by_pk(id: $id) {
      id
    }
  }
`;
