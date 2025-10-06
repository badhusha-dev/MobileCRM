import { gql } from '@apollo/client';

export const GET_DASHBOARD_STATS = gql`
  query GetDashboardStats {
    customers_aggregate {
      aggregate {
        count
      }
    }
    leads_aggregate(where: { stage: { _nin: ["Lost"] } }) {
      aggregate {
        count
      }
    }
    opportunities_aggregate(where: { stage: { _nin: ["Closed Lost"] } }) {
      aggregate {
        sum {
          value
        }
      }
    }
    activities_aggregate(where: { created_at: { _gte: "now() - interval '7 days'" } }) {
      aggregate {
        count
      }
    }
  }
`;

export const SUBSCRIBE_DASHBOARD = gql`
  subscription SubscribeDashboard {
    customers_aggregate {
      aggregate {
        count
      }
    }
    leads_aggregate(where: { stage: { _nin: ["Lost"] } }) {
      aggregate {
        count
      }
    }
    opportunities_aggregate(where: { stage: { _nin: ["Closed Lost"] } }) {
      aggregate {
        sum {
          value
        }
      }
    }
    activities(
      where: { created_at: { _gte: "now() - interval '7 days'" } }
      order_by: { created_at: desc }
      limit: 5
    ) {
      id
      type
      subject
      scheduled_at
      created_at
    }
  }
`;
