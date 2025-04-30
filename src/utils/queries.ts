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

export const QUERY_TILES_OF_GAME = gql`
  query octaFlipTileModels($gameId: u64) {
    octaFlipTileModels(where: { game_id: $gameId }, limit: 64) {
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
    octaFlipTileModels(where: { game_id: $gameId, color: $color }) {
      totalCount
    }
  }
`;

export const QUERY_PLAYER_HAS_JOINED = gql`
  query playerHasJoined($gameId: u64, $player_address: felt252) {
    octaFlipPlayerInGameModels(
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

export const QUERY_PLAYER_IN_GAME = gql`
  query octaFlipPlayerInGameModels($gameId: u64, $player_address: felt252) {
    octaFlipPlayerInGameModels(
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

///

export const QUERY_SINGLE_GAME = gql`
  query octaFlipGameModels($gameId: u64) {
    octaFlipGameModels(where: { id: $gameId }) {
      edges {
        node {
          id
          board_width
          board_height
          number_of_players
          number_of_tiles_claimed
          status
          is_live
          starts_at
          ends_at
          duration
          winner
          pilot
        }
      }
    }
  }
`;

export const QUERY_MANY_GAMES = gql`
  query octaFlipGamesByIds($gameIds: [u64!]) {
    octaFlipGameModels(where: { idIN: $gameIds }) {
      edges {
        node {
          id
          board_width
          board_height
          number_of_players
          status
          is_live
          starts_at
          ends_at
          duration
          winner
          pilot
        }
      }
    }
  }
`;

export const QUERY_TOTAL_GAMES_PLAYED_BY_PLAYER = gql`
  query octaFlipPlayerInGameModels($player_address: felt252) {
    octaFlipPlayerInGameModels(
      limit: 1000000
      where: { player_address: $player_address }
    ) {
      totalCount
    }
  }
`;

export const QUERY_TOTAL_TILES_CLAIMED_BY_PLAYER = gql`
  query octaFlipTileClaimModels($player_address: felt252) {
    octaFlipTileClaimModels(
      limit: 1000000
      where: { player: $player_address }
    ) {
      totalCount
    }
  }
`;

export const QUERY_GAMES_PLAYED_BY_PLAYER = gql`
  query octaFlipPlayerInGameModels($player_address: felt252) {
    octaFlipPlayerInGameModels(
      limit: 1000000
      where: { player_address: $player_address }
    ) {
      edges {
        node {
          game_id
          color
          joined
        }
      }
    }
  }
`;

export const QUERY_TILE_CLAIMER = gql`
  query octaFlipTileModels($gameId: u64, $x: u8, $y: u8) {
    octaFlipTileModels(where: { game_id: $gameId, x: $x, y: $y }) {
      edges {
        node {
          claimed
        }
      }
    }
  }
`;

export const QUERY_PLAYERS_IN_SPECIFIC_HOUSE_IN_GAME = gql`
  query octaFlipInGameModels($gameId: u64, $color: felt252) {
    octaFlipPlayerInGameModels(
      where: { game_id: $gameId, color: $color }
      limit: 1000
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

export const QUERY_TOTAL_TILES_CLAIMED_IN_GAME = gql`
  query octaFlipTileClaimModels($gameId: u64) {
    octaFlipTileClaimModels(limit: 1000000, where: { game_id: $gameId }) {
      totalCount
    }
  }
`;

export const QUERY_ALL_PLAYERS = gql`
  query octaFlipPlayerModels {
    octaFlipPlayerModels(limit: 100000) {
      edges {
        node {
          owner
          username
          birthed_at
          number_of_games_won
          number_of_tiles_claimed
        }
      }
    }
  }
`;

export const QUERY_SINGLE_PLAYER = gql`
  query octaFlipPlayerModels($player_address: felt252) {
    octaFlipPlayerModels(where: { owner: $player_address }) {
      edges {
        node {
          owner
          username
          birthed_at
          number_of_games_won
          number_of_tiles_claimed
          number_of_games_played
        }
      }
    }
  }
`;

export const QUERY_PLAYERS_IN_GAME_WITH_COLOR = gql`
  query octaFlipPlayerInGameModels($gameId: u64, $color: felt252) {
    octaFlipPlayerInGameModels(
      where: { game_id: $gameId, color: $color }
      limit: 100000
    ) {
      edges {
        node {
          player_address
        }
      }
    }
  }
`;

export const QUERY_SINGLE_TILE = gql`
  query octaFlipTileModels($gameId: u64, $x: u8, $y: u8) {
    octaFlipTileModels(where: { game_id: $gameId, x: $x, y: $y }, limit: 64) {
      edges {
        node {
          claimed
          color
        }
      }
    }
  }
`;
