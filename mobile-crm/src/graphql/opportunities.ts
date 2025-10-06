import { gql } from '@apollo/client';

export const GET_OPPORTUNITIES = gql`
  query GetOpportunities($stage: String) {
    opportunities(
      where: { stage: { _eq: $stage } }
      order_by: { created_at: desc }
    ) {
      id
      name
      value
      stage
      customer_id
      customer {
        id
        name
        company
      }
      close_date
      created_at
      updated_at
    }
    opportunities_aggregate(where: { stage: { _eq: $stage } }) {
      aggregate {
        sum {
          value
        }
      }
    }
  }
`;

export const GET_OPPORTUNITY = gql`
  query GetOpportunity($id: uuid!) {
    opportunities_by_pk(id: $id) {
      id
      name
      value
      stage
      customer_id
      customer {
        id
        name
        email
        phone
        company
      }
      close_date
      created_at
      updated_at
    }
  }
`;

export const INSERT_OPPORTUNITY = gql`
  mutation InsertOpportunity($object: opportunities_insert_input!) {
    insert_opportunities_one(object: $object) {
      id
      name
      value
      stage
      customer_id
      close_date
      created_at
      updated_at
    }
  }
`;

export const UPDATE_OPPORTUNITY = gql`
  mutation UpdateOpportunity($id: uuid!, $set: opportunities_set_input!) {
    update_opportunities_by_pk(pk_columns: { id: $id }, _set: $set) {
      id
      name
      value
      stage
      close_date
      updated_at
    }
  }
`;

export const DELETE_OPPORTUNITY = gql`
  mutation DeleteOpportunity($id: uuid!) {
    delete_opportunities_by_pk(id: $id) {
      id
    }
  }
`;
