import { gql } from '@apollo/client';

export const GET_CUSTOMERS = gql`
  query GetCustomers($limit: Int!, $offset: Int!, $search: String) {
    customers(
      limit: $limit
      offset: $offset
      where: {
        _or: [
          { name: { _ilike: $search } }
          { email: { _ilike: $search } }
          { company: { _ilike: $search } }
        ]
      }
      order_by: { created_at: desc }
    ) {
      id
      name
      email
      phone
      company
      created_at
      updated_at
    }
    customers_aggregate(
      where: {
        _or: [
          { name: { _ilike: $search } }
          { email: { _ilike: $search } }
          { company: { _ilike: $search } }
        ]
      }
    ) {
      aggregate {
        count
      }
    }
  }
`;

export const GET_CUSTOMER = gql`
  query GetCustomer($id: uuid!) {
    customers_by_pk(id: $id) {
      id
      name
      email
      phone
      company
      created_at
      updated_at
      opportunities {
        id
        name
        value
        stage
        close_date
      }
      activities {
        id
        type
        subject
        scheduled_at
        completed
      }
    }
  }
`;

export const INSERT_CUSTOMER = gql`
  mutation InsertCustomer($object: customers_insert_input!) {
    insert_customers_one(object: $object) {
      id
      name
      email
      phone
      company
      created_at
      updated_at
    }
  }
`;

export const UPDATE_CUSTOMER = gql`
  mutation UpdateCustomer($id: uuid!, $set: customers_set_input!) {
    update_customers_by_pk(pk_columns: { id: $id }, _set: $set) {
      id
      name
      email
      phone
      company
      updated_at
    }
  }
`;

export const DELETE_CUSTOMER = gql`
  mutation DeleteCustomer($id: uuid!) {
    delete_customers_by_pk(id: $id) {
      id
    }
  }
`;
