import { gql } from "@apollo/client";
import { QUERY_LIMIT } from "./constants";

export const QUERY_ALL_GAMES = gql`
  query {
    octaFlipGameModels(limit: 1000000) {
      edges {
        node {
          id
          board_width
          board_height
          data
          number_of_players
          is_live
        }
      }
    }
  }
`;

export const QUERY_SINGLE_GAME = gql`
  query octaFlipGameModels($gameId: u64) {
    octaFlipGameModels(where: { id: $gameId }) {
      edges {
        node {
          id
          number_of_players
          is_live
        }
      }
    }
  }
`;

export const QUERY_SINGLE_COMPETITIVE_GAME = gql`
  query octaFlipGameModels($gameId: u64) {
    octaFlipCompetitiveGameModels(where: { id: $gameId }) {
      edges {
        node {
          id
          number_of_players
          starts_at
          ends_at
          duration
          status
          is_live
          pilot
        }
      }
    }
  }
`;

export const QUERY_PLAYERS_IN_GAME = gql`
  query octaFlipPlayerInGameModels($gameId: u64) {
    octaFlipPlayerInGameModels(where: { game_id: $gameId }) {
      edges {
        node {
          game_id
          player_id
          player_address
        }
      }
    }
  }
`;
export const QUERY_PLAYERS_IN_SPECIFIC_HOUSE_IN_COMPETITIVE_GAME = gql`
  query octaFlipPlayerInCompetitiveGameModels($gameId: u64, $color: felt252) {
    octaFlipPlayerInCompetitiveGameModels(
      where: { game_id: $gameId, color: $color }
    ) {
      edges {
        node {
          player_address
          joined
        }
      }
    }
  }
`;

export const QUERY_TILES_OF_GAME = gql`
  query octaFlipTileModels($gameId: u64) {
    octaFlipTileModels(limit: 64, where: { game_id: $gameId }) {
      edges {
        node {
          x
          y
          game_id
          claimed
        }
      }
    }
  }
`;

export const QUERY_TILES_OF_COMPETITIVE_GAME = gql`
  query octaFlipTileModels($gameId: u64) {
    octaFlipTileCompetitiveModels(where: { game_id: $gameId }, limit: 64) {
      edges {
        node {
          x
          y
          claimed
          color
        }
      }
    }
  }
`;
export const QUERY_TILE_CLAIMER = gql`
  query octaFlipTileCompetitiveModels($gameId: u64, $x: u8, $y: u8) {
    octaFlipTileCompetitiveModels(where: { game_id: $gameId, x: $x, y: $y }) {
      edges {
        node {
          claimed
        }
      }
    }
  }
`;

export const QUERY_PLAYER_AT_POSITION = gql`
  query octaFlipPlayerInGameModels($gameId: u64, $x: u8, $y: u8) {
    octaFlipPlayerInGameModels(where: { game_id: $gameId, x: $x, y: $y }) {
      edges {
        node {
          game_id
          claimed
          x
          y
        }
      }
    }
  }
`;

export const QUERY_FLIPPED_TILES_COUNT = gql`
  query octaFlipTileModels($gameId: u64, $player_address: felt252) {
    octaFlipTileModels(where: { game_id: $gameId, claimed: $player_address }) {
      totalCount
    }
  }
`;

export const QUERY_TILES_BY_COLOR = gql`
  query octaFlipTileModels($gameId: u64, $color: felt252) {
    octaFlipTileCompetitiveModels(where: { game_id: $gameId, color: $color }) {
      totalCount
    }
  }
`;

export const QUERY_PLAYER_HAS_JOINED = gql`
  query playerHasJoined($gameId: u64, $player_address: felt252) {
    octaFlipPlayerInCompetitiveGameModels(
      where: { game_id: $gameId, player_address: $player_address }
    ) {
      edges {
        node {
          joined
        }
      }
    }
  }
`;

export const QUERY_PLAYER_IN_COMPETITIVE_GAME = gql`
  query octaFlipPlayerInCompetitiveGameModels(
    $gameId: u64
    $player_address: felt252
  ) {
    octaFlipPlayerInCompetitiveGameModels(
      where: { game_id: $gameId, player_address: $player_address }
    ) {
      edges {
        node {
          joined
          color
        }
      }
    }
  }
`;
