import { gql } from "@apollo/client";

export const GET_USERS_WITH_POSTS = gql`
  query GetUsersWithPosts($page: Int!, $limit: Int!, $postLimit: Int!) {
    users(options: { paginate: { page: $page, limit: $limit } }) {
      data {
        id
        name
        username
        posts(options: { paginate: { page: 1, limit: $postLimit } }) {
          data {
            id
            title
          }
        }
      }
    }
  }
`;
