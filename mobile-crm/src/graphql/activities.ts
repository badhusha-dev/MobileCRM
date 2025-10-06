import { gql } from '@apollo/client';

export const GET_ACTIVITIES = gql`
  query GetActivities($limit: Int!, $offset: Int!) {
    activities(
      limit: $limit
      offset: $offset
      order_by: { scheduled_at: desc }
    ) {
      id
      type
      subject
      description
      customer_id
      customer {
        id
        name
        company
      }
      lead_id
      lead {
        id
        name
        company
      }
      scheduled_at
      completed
      created_by
      created_user {
        id
        name
      }
      created_at
      updated_at
    }
  }
`;

export const SUBSCRIBE_ACTIVITIES = gql`
  subscription SubscribeActivities($userId: uuid!) {
    activities(
      where: { created_by: { _eq: $userId } }
      order_by: { scheduled_at: desc }
      limit: 20
    ) {
      id
      type
      subject
      description
      customer_id
      customer {
        id
        name
        company
      }
      lead_id
      lead {
        id
        name
        company
      }
      scheduled_at
      completed
      created_by
      created_at
      updated_at
    }
  }
`;

export const INSERT_ACTIVITY = gql`
  mutation InsertActivity($object: activities_insert_input!) {
    insert_activities_one(object: $object) {
      id
      type
      subject
      description
      customer_id
      lead_id
      scheduled_at
      completed
      created_by
      created_at
      updated_at
    }
  }
`;

export const UPDATE_ACTIVITY = gql`
  mutation UpdateActivity($id: uuid!, $set: activities_set_input!) {
    update_activities_by_pk(pk_columns: { id: $id }, _set: $set) {
      id
      type
      subject
      completed
      updated_at
    }
  }
`;

export const DELETE_ACTIVITY = gql`
  mutation DeleteActivity($id: uuid!) {
    delete_activities_by_pk(id: $id) {
      id
    }
  }
`;
