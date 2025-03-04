import { gql } from "@apollo/client";

export const EVENT_MESSAGE_UPDATED_SUBSCRIPTION = gql`
  subscription eventMessageUpdated {
    eventMessageUpdated {
      id
      keys
      eventId
      executedAt
      createdAt
      updatedAt
      models {
        __typename
      }
      __typename
    }
  }
`;
