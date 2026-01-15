import { gql } from 'graphql-request';

export const GET_CHARACTERS = gql`
  query GetCharacters($filters: CharacterFilterInput) {
    characters(filters: $filters) {
      id
      image
      name
      status
      gender
      description
    }
  }
`;
