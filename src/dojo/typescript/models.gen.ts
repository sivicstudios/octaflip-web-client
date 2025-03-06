import type { SchemaType as ISchemaType } from "@dojoengine/sdk";

import { BigNumberish } from 'starknet';

// Type definition for `octa_flip::models::CompetitiveGame` struct
export interface CompetitiveGame {
	id: BigNumberish;
	board_width: BigNumberish;
	board_height: BigNumberish;
	number_of_players: BigNumberish;
	status: BigNumberish;
	is_live: boolean;
	starts_at: BigNumberish;
	ends_at: BigNumberish;
	duration: BigNumberish;
	pilot: string;
}

// Type definition for `octa_flip::models::CompetitiveGameValue` struct
export interface CompetitiveGameValue {
	board_width: BigNumberish;
	board_height: BigNumberish;
	number_of_players: BigNumberish;
	status: BigNumberish;
	is_live: boolean;
	starts_at: BigNumberish;
	ends_at: BigNumberish;
	duration: BigNumberish;
	pilot: string;
}

// Type definition for `octa_flip::models::Game` struct
export interface Game {
	id: BigNumberish;
	board_width: BigNumberish;
	board_height: BigNumberish;
	number_of_players: BigNumberish;
	data: BigNumberish;
	is_live: boolean;
}

// Type definition for `octa_flip::models::GameCounter` struct
export interface GameCounter {
	id: BigNumberish;
	current_val: BigNumberish;
}

// Type definition for `octa_flip::models::GameCounterValue` struct
export interface GameCounterValue {
	current_val: BigNumberish;
}

// Type definition for `octa_flip::models::GameValue` struct
export interface GameValue {
	board_width: BigNumberish;
	board_height: BigNumberish;
	number_of_players: BigNumberish;
	data: BigNumberish;
	is_live: boolean;
}

// Type definition for `octa_flip::models::PlayerAtPosition` struct
export interface PlayerAtPosition {
	game_id: BigNumberish;
	player: string;
	x: BigNumberish;
	y: BigNumberish;
}

// Type definition for `octa_flip::models::PlayerAtPositionValue` struct
export interface PlayerAtPositionValue {
	x: BigNumberish;
	y: BigNumberish;
}

// Type definition for `octa_flip::models::PlayerInCompetitiveGame` struct
export interface PlayerInCompetitiveGame {
	game_id: BigNumberish;
	player_address: string;
	color: BigNumberish;
	joined: boolean;
}

// Type definition for `octa_flip::models::PlayerInCompetitiveGameValue` struct
export interface PlayerInCompetitiveGameValue {
	color: BigNumberish;
	joined: boolean;
}

// Type definition for `octa_flip::models::PlayerInGame` struct
export interface PlayerInGame {
	game_id: BigNumberish;
	player_id: BigNumberish;
	player_address: string;
}

// Type definition for `octa_flip::models::PlayerInGameValue` struct
export interface PlayerInGameValue {
	player_address: string;
}

// Type definition for `octa_flip::models::Tile` struct
export interface Tile {
	x: BigNumberish;
	y: BigNumberish;
	game_id: BigNumberish;
	claimed: string;
}

// Type definition for `octa_flip::models::TileCompetitive` struct
export interface TileCompetitive {
	x: BigNumberish;
	y: BigNumberish;
	game_id: BigNumberish;
	claimed: string;
	color: BigNumberish;
}

// Type definition for `octa_flip::models::TileCompetitiveValue` struct
export interface TileCompetitiveValue {
	claimed: string;
	color: BigNumberish;
}

// Type definition for `octa_flip::models::TileValue` struct
export interface TileValue {
	claimed: string;
}

// Type definition for `octa_flip::systems::actions::actions::CompetitiveGameEnded` struct
export interface CompetitiveGameEnded {
	game_id: BigNumberish;
	end_time: BigNumberish;
	winner: BigNumberish;
	timestamp: BigNumberish;
}

// Type definition for `octa_flip::systems::actions::actions::CompetitiveGameEndedValue` struct
export interface CompetitiveGameEndedValue {
	timestamp: BigNumberish;
}

// Type definition for `octa_flip::systems::actions::actions::CompetitivePlayerJoined` struct
export interface CompetitivePlayerJoined {
	game_id: BigNumberish;
	player_address: string;
	color: BigNumberish;
	timestamp: BigNumberish;
}

// Type definition for `octa_flip::systems::actions::actions::CompetitivePlayerJoinedValue` struct
export interface CompetitivePlayerJoinedValue {
	color: BigNumberish;
	timestamp: BigNumberish;
}

// Type definition for `octa_flip::systems::actions::actions::GameCreated` struct
export interface GameCreated {
	game_id: BigNumberish;
	board_width: BigNumberish;
	board_height: BigNumberish;
	number_of_players: BigNumberish;
}

// Type definition for `octa_flip::systems::actions::actions::GameCreatedValue` struct
export interface GameCreatedValue {
	board_width: BigNumberish;
	board_height: BigNumberish;
	number_of_players: BigNumberish;
}

// Type definition for `octa_flip::systems::actions::actions::GameEnded` struct
export interface GameEnded {
	game_id: BigNumberish;
	end_time: BigNumberish;
	winner: string;
	timestamp: BigNumberish;
}

// Type definition for `octa_flip::systems::actions::actions::GameEndedValue` struct
export interface GameEndedValue {
	timestamp: BigNumberish;
}

// Type definition for `octa_flip::systems::actions::actions::GameStarted` struct
export interface GameStarted {
	game_id: BigNumberish;
	start_time: BigNumberish;
	timestamp: BigNumberish;
}

// Type definition for `octa_flip::systems::actions::actions::GameStartedValue` struct
export interface GameStartedValue {
	timestamp: BigNumberish;
}

// Type definition for `octa_flip::systems::actions::actions::PlayerJoined` struct
export interface PlayerJoined {
	game_id: BigNumberish;
	player_id: BigNumberish;
	player_address: string;
	timestamp: BigNumberish;
}

// Type definition for `octa_flip::systems::actions::actions::PlayerJoinedValue` struct
export interface PlayerJoinedValue {
	timestamp: BigNumberish;
}

// Type definition for `octa_flip::systems::actions::actions::TileClaim` struct
export interface TileClaim {
	game_id: BigNumberish;
	player: string;
	x: BigNumberish;
	y: BigNumberish;
	timestamp: BigNumberish;
}

// Type definition for `octa_flip::systems::actions::actions::TileClaimValue` struct
export interface TileClaimValue {
	timestamp: BigNumberish;
}

export interface SchemaType extends ISchemaType {
	octa_flip: {
		CompetitiveGame: CompetitiveGame,
		CompetitiveGameValue: CompetitiveGameValue,
		Game: Game,
		GameCounter: GameCounter,
		GameCounterValue: GameCounterValue,
		GameValue: GameValue,
		PlayerAtPosition: PlayerAtPosition,
		PlayerAtPositionValue: PlayerAtPositionValue,
		PlayerInCompetitiveGame: PlayerInCompetitiveGame,
		PlayerInCompetitiveGameValue: PlayerInCompetitiveGameValue,
		PlayerInGame: PlayerInGame,
		PlayerInGameValue: PlayerInGameValue,
		Tile: Tile,
		TileCompetitive: TileCompetitive,
		TileCompetitiveValue: TileCompetitiveValue,
		TileValue: TileValue,
		CompetitiveGameEnded: CompetitiveGameEnded,
		CompetitiveGameEndedValue: CompetitiveGameEndedValue,
		CompetitivePlayerJoined: CompetitivePlayerJoined,
		CompetitivePlayerJoinedValue: CompetitivePlayerJoinedValue,
		GameCreated: GameCreated,
		GameCreatedValue: GameCreatedValue,
		GameEnded: GameEnded,
		GameEndedValue: GameEndedValue,
		GameStarted: GameStarted,
		GameStartedValue: GameStartedValue,
		PlayerJoined: PlayerJoined,
		PlayerJoinedValue: PlayerJoinedValue,
		TileClaim: TileClaim,
		TileClaimValue: TileClaimValue,
	},
}
export const schema: SchemaType = {
	octa_flip: {
		CompetitiveGame: {
			id: 0,
			board_width: 0,
			board_height: 0,
			number_of_players: 0,
			status: 0,
			is_live: false,
			starts_at: 0,
			ends_at: 0,
			duration: 0,
			pilot: "",
		},
		CompetitiveGameValue: {
			board_width: 0,
			board_height: 0,
			number_of_players: 0,
			status: 0,
			is_live: false,
			starts_at: 0,
			ends_at: 0,
			duration: 0,
			pilot: "",
		},
		Game: {
			id: 0,
			board_width: 0,
			board_height: 0,
			number_of_players: 0,
			data: 0,
			is_live: false,
		},
		GameCounter: {
			id: 0,
			current_val: 0,
		},
		GameCounterValue: {
			current_val: 0,
		},
		GameValue: {
			board_width: 0,
			board_height: 0,
			number_of_players: 0,
			data: 0,
			is_live: false,
		},
		PlayerAtPosition: {
			game_id: 0,
			player: "",
			x: 0,
			y: 0,
		},
		PlayerAtPositionValue: {
			x: 0,
			y: 0,
		},
		PlayerInCompetitiveGame: {
			game_id: 0,
			player_address: "",
			color: 0,
			joined: false,
		},
		PlayerInCompetitiveGameValue: {
			color: 0,
			joined: false,
		},
		PlayerInGame: {
			game_id: 0,
			player_id: 0,
			player_address: "",
		},
		PlayerInGameValue: {
			player_address: "",
		},
		Tile: {
			x: 0,
			y: 0,
			game_id: 0,
			claimed: "",
		},
		TileCompetitive: {
			x: 0,
			y: 0,
			game_id: 0,
			claimed: "",
			color: 0,
		},
		TileCompetitiveValue: {
			claimed: "",
			color: 0,
		},
		TileValue: {
			claimed: "",
		},
		CompetitiveGameEnded: {
			game_id: 0,
			end_time: 0,
			winner: 0,
			timestamp: 0,
		},
		CompetitiveGameEndedValue: {
			timestamp: 0,
		},
		CompetitivePlayerJoined: {
			game_id: 0,
			player_address: "",
			color: 0,
			timestamp: 0,
		},
		CompetitivePlayerJoinedValue: {
			color: 0,
			timestamp: 0,
		},
		GameCreated: {
			game_id: 0,
			board_width: 0,
			board_height: 0,
			number_of_players: 0,
		},
		GameCreatedValue: {
			board_width: 0,
			board_height: 0,
			number_of_players: 0,
		},
		GameEnded: {
			game_id: 0,
			end_time: 0,
			winner: "",
			timestamp: 0,
		},
		GameEndedValue: {
			timestamp: 0,
		},
		GameStarted: {
			game_id: 0,
			start_time: 0,
			timestamp: 0,
		},
		GameStartedValue: {
			timestamp: 0,
		},
		PlayerJoined: {
			game_id: 0,
			player_id: 0,
			player_address: "",
			timestamp: 0,
		},
		PlayerJoinedValue: {
			timestamp: 0,
		},
		TileClaim: {
			game_id: 0,
			player: "",
			x: 0,
			y: 0,
			timestamp: 0,
		},
		TileClaimValue: {
			timestamp: 0,
		},
	},
};
export enum ModelsMapping {
	CompetitiveGame = 'octa_flip-CompetitiveGame',
	CompetitiveGameValue = 'octa_flip-CompetitiveGameValue',
	Game = 'octa_flip-Game',
	GameCounter = 'octa_flip-GameCounter',
	GameCounterValue = 'octa_flip-GameCounterValue',
	GameValue = 'octa_flip-GameValue',
	PlayerAtPosition = 'octa_flip-PlayerAtPosition',
	PlayerAtPositionValue = 'octa_flip-PlayerAtPositionValue',
	PlayerInCompetitiveGame = 'octa_flip-PlayerInCompetitiveGame',
	PlayerInCompetitiveGameValue = 'octa_flip-PlayerInCompetitiveGameValue',
	PlayerInGame = 'octa_flip-PlayerInGame',
	PlayerInGameValue = 'octa_flip-PlayerInGameValue',
	Tile = 'octa_flip-Tile',
	TileCompetitive = 'octa_flip-TileCompetitive',
	TileCompetitiveValue = 'octa_flip-TileCompetitiveValue',
	TileValue = 'octa_flip-TileValue',
	CompetitiveGameEnded = 'octa_flip-CompetitiveGameEnded',
	CompetitiveGameEndedValue = 'octa_flip-CompetitiveGameEndedValue',
	CompetitivePlayerJoined = 'octa_flip-CompetitivePlayerJoined',
	CompetitivePlayerJoinedValue = 'octa_flip-CompetitivePlayerJoinedValue',
	GameCreated = 'octa_flip-GameCreated',
	GameCreatedValue = 'octa_flip-GameCreatedValue',
	GameEnded = 'octa_flip-GameEnded',
	GameEndedValue = 'octa_flip-GameEndedValue',
	GameStarted = 'octa_flip-GameStarted',
	GameStartedValue = 'octa_flip-GameStartedValue',
	PlayerJoined = 'octa_flip-PlayerJoined',
	PlayerJoinedValue = 'octa_flip-PlayerJoinedValue',
	TileClaim = 'octa_flip-TileClaim',
	TileClaimValue = 'octa_flip-TileClaimValue',
}