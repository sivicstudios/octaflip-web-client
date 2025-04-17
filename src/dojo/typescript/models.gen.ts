import type { SchemaType as ISchemaType } from "@dojoengine/sdk";

import { BigNumberish } from 'starknet';

// Type definition for `octa_flip::models::game::Game` struct
export interface Game {
	id: BigNumberish;
	board_width: BigNumberish;
	board_height: BigNumberish;
	number_of_players: BigNumberish;
	number_of_tiles_claimed: BigNumberish;
	status: BigNumberish;
	is_live: boolean;
	starts_at: BigNumberish;
	ends_at: BigNumberish;
	duration: BigNumberish;
	pilot: string;
	winner: BigNumberish;
}

// Type definition for `octa_flip::models::game::GameCounter` struct
export interface GameCounter {
	id: BigNumberish;
	current_val: BigNumberish;
}

// Type definition for `octa_flip::models::game::GameCounterValue` struct
export interface GameCounterValue {
	current_val: BigNumberish;
}

// Type definition for `octa_flip::models::game::GameTag` struct
export interface GameTag {
	game_id: BigNumberish;
	player_id: BigNumberish;
	color: BigNumberish;
	player_address: string;
}

// Type definition for `octa_flip::models::game::GameTagValue` struct
export interface GameTagValue {
	color: BigNumberish;
	player_address: string;
}

// Type definition for `octa_flip::models::game::GameValue` struct
export interface GameValue {
	board_width: BigNumberish;
	board_height: BigNumberish;
	number_of_players: BigNumberish;
	number_of_tiles_claimed: BigNumberish;
	status: BigNumberish;
	is_live: boolean;
	starts_at: BigNumberish;
	ends_at: BigNumberish;
	duration: BigNumberish;
	pilot: string;
	winner: BigNumberish;
}

// Type definition for `octa_flip::models::game::PlayerAtPosition` struct
export interface PlayerAtPosition {
	game_id: BigNumberish;
	player: string;
	x: BigNumberish;
	y: BigNumberish;
}

// Type definition for `octa_flip::models::game::PlayerAtPositionValue` struct
export interface PlayerAtPositionValue {
	x: BigNumberish;
	y: BigNumberish;
}

// Type definition for `octa_flip::models::game::PlayerInGame` struct
export interface PlayerInGame {
	game_id: BigNumberish;
	player_address: string;
	color: BigNumberish;
	joined: boolean;
}

// Type definition for `octa_flip::models::game::PlayerInGameValue` struct
export interface PlayerInGameValue {
	color: BigNumberish;
	joined: boolean;
}

// Type definition for `octa_flip::models::game::Tile` struct
export interface Tile {
	x: BigNumberish;
	y: BigNumberish;
	game_id: BigNumberish;
	claimed: string;
	color: BigNumberish;
}

// Type definition for `octa_flip::models::game::TileValue` struct
export interface TileValue {
	claimed: string;
	color: BigNumberish;
}

// Type definition for `octa_flip::models::player::AddressToUsername` struct
export interface AddressToUsername {
	address: string;
	username: BigNumberish;
}

// Type definition for `octa_flip::models::player::AddressToUsernameValue` struct
export interface AddressToUsernameValue {
	username: BigNumberish;
}

// Type definition for `octa_flip::models::player::Player` struct
export interface Player {
	username: BigNumberish;
	owner: string;
	birthed_at: BigNumberish;
	number_of_games_played: BigNumberish;
	number_of_games_won: BigNumberish;
	number_of_games_created: BigNumberish;
	number_of_tiles_claimed: BigNumberish;
}

// Type definition for `octa_flip::models::player::PlayerValue` struct
export interface PlayerValue {
	owner: string;
	birthed_at: BigNumberish;
	number_of_games_played: BigNumberish;
	number_of_games_won: BigNumberish;
	number_of_games_created: BigNumberish;
	number_of_tiles_claimed: BigNumberish;
}

// Type definition for `octa_flip::models::player::UsernameToAddress` struct
export interface UsernameToAddress {
	username: BigNumberish;
	address: string;
}

// Type definition for `octa_flip::models::player::UsernameToAddressValue` struct
export interface UsernameToAddressValue {
	address: string;
}

// Type definition for `octa_flip::events::game::GameEvents::GameCreated` struct
export interface GameCreated {
	game_id: BigNumberish;
	board_width: BigNumberish;
	board_height: BigNumberish;
	number_of_players: BigNumberish;
}

// Type definition for `octa_flip::events::game::GameEvents::GameCreatedValue` struct
export interface GameCreatedValue {
	board_width: BigNumberish;
	board_height: BigNumberish;
	number_of_players: BigNumberish;
}

// Type definition for `octa_flip::events::game::GameEvents::GameEnded` struct
export interface GameEnded {
	game_id: BigNumberish;
	end_time: BigNumberish;
	winner: BigNumberish;
	timestamp: BigNumberish;
}

// Type definition for `octa_flip::events::game::GameEvents::GameEndedValue` struct
export interface GameEndedValue {
	timestamp: BigNumberish;
}

// Type definition for `octa_flip::events::game::GameEvents::GameStarted` struct
export interface GameStarted {
	game_id: BigNumberish;
	start_time: BigNumberish;
	timestamp: BigNumberish;
}

// Type definition for `octa_flip::events::game::GameEvents::GameStartedValue` struct
export interface GameStartedValue {
	timestamp: BigNumberish;
}

// Type definition for `octa_flip::events::game::GameEvents::TileClaim` struct
export interface TileClaim {
	game_id: BigNumberish;
	player: string;
	x: BigNumberish;
	y: BigNumberish;
	color: BigNumberish;
	timestamp: BigNumberish;
}

// Type definition for `octa_flip::events::game::GameEvents::TileClaimValue` struct
export interface TileClaimValue {
	timestamp: BigNumberish;
}

// Type definition for `octa_flip::events::player::PlayerEvents::PlayerBirthed` struct
export interface PlayerBirthed {
	username: BigNumberish;
	timestamp: BigNumberish;
}

// Type definition for `octa_flip::events::player::PlayerEvents::PlayerBirthedValue` struct
export interface PlayerBirthedValue {
	timestamp: BigNumberish;
}

// Type definition for `octa_flip::events::player::PlayerEvents::PlayerJoined` struct
export interface PlayerJoined {
	game_id: BigNumberish;
	player_address: string;
	color: BigNumberish;
	timestamp: BigNumberish;
}

// Type definition for `octa_flip::events::player::PlayerEvents::PlayerJoinedValue` struct
export interface PlayerJoinedValue {
	color: BigNumberish;
	timestamp: BigNumberish;
}

export interface SchemaType extends ISchemaType {
	octa_flip: {
		Game: Game,
		GameCounter: GameCounter,
		GameCounterValue: GameCounterValue,
		GameTag: GameTag,
		GameTagValue: GameTagValue,
		GameValue: GameValue,
		PlayerAtPosition: PlayerAtPosition,
		PlayerAtPositionValue: PlayerAtPositionValue,
		PlayerInGame: PlayerInGame,
		PlayerInGameValue: PlayerInGameValue,
		Tile: Tile,
		TileValue: TileValue,
		AddressToUsername: AddressToUsername,
		AddressToUsernameValue: AddressToUsernameValue,
		Player: Player,
		PlayerValue: PlayerValue,
		UsernameToAddress: UsernameToAddress,
		UsernameToAddressValue: UsernameToAddressValue,
		GameCreated: GameCreated,
		GameCreatedValue: GameCreatedValue,
		GameEnded: GameEnded,
		GameEndedValue: GameEndedValue,
		GameStarted: GameStarted,
		GameStartedValue: GameStartedValue,
		TileClaim: TileClaim,
		TileClaimValue: TileClaimValue,
		PlayerBirthed: PlayerBirthed,
		PlayerBirthedValue: PlayerBirthedValue,
		PlayerJoined: PlayerJoined,
		PlayerJoinedValue: PlayerJoinedValue,
	},
}
export const schema: SchemaType = {
	octa_flip: {
		Game: {
			id: 0,
			board_width: 0,
			board_height: 0,
			number_of_players: 0,
			number_of_tiles_claimed: 0,
			status: 0,
			is_live: false,
			starts_at: 0,
			ends_at: 0,
			duration: 0,
			pilot: "",
			winner: 0,
		},
		GameCounter: {
			id: 0,
			current_val: 0,
		},
		GameCounterValue: {
			current_val: 0,
		},
		GameTag: {
			game_id: 0,
			player_id: 0,
			color: 0,
			player_address: "",
		},
		GameTagValue: {
			color: 0,
			player_address: "",
		},
		GameValue: {
			board_width: 0,
			board_height: 0,
			number_of_players: 0,
			number_of_tiles_claimed: 0,
			status: 0,
			is_live: false,
			starts_at: 0,
			ends_at: 0,
			duration: 0,
			pilot: "",
			winner: 0,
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
		PlayerInGame: {
			game_id: 0,
			player_address: "",
			color: 0,
			joined: false,
		},
		PlayerInGameValue: {
			color: 0,
			joined: false,
		},
		Tile: {
			x: 0,
			y: 0,
			game_id: 0,
			claimed: "",
			color: 0,
		},
		TileValue: {
			claimed: "",
			color: 0,
		},
		AddressToUsername: {
			address: "",
			username: 0,
		},
		AddressToUsernameValue: {
			username: 0,
		},
		Player: {
			username: 0,
			owner: "",
			birthed_at: 0,
		number_of_games_played: 0,
		number_of_games_won: 0,
		number_of_games_created: 0,
		number_of_tiles_claimed: 0,
		},
		PlayerValue: {
			owner: "",
			birthed_at: 0,
		number_of_games_played: 0,
		number_of_games_won: 0,
		number_of_games_created: 0,
		number_of_tiles_claimed: 0,
		},
		UsernameToAddress: {
			username: 0,
			address: "",
		},
		UsernameToAddressValue: {
			address: "",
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
			winner: 0,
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
		TileClaim: {
			game_id: 0,
			player: "",
			x: 0,
			y: 0,
			color: 0,
			timestamp: 0,
		},
		TileClaimValue: {
			timestamp: 0,
		},
		PlayerBirthed: {
			username: 0,
			timestamp: 0,
		},
		PlayerBirthedValue: {
			timestamp: 0,
		},
		PlayerJoined: {
			game_id: 0,
			player_address: "",
			color: 0,
			timestamp: 0,
		},
		PlayerJoinedValue: {
			color: 0,
			timestamp: 0,
		},
	},
};
export enum ModelsMapping {
	Game = 'octa_flip-Game',
	GameCounter = 'octa_flip-GameCounter',
	GameCounterValue = 'octa_flip-GameCounterValue',
	GameTag = 'octa_flip-GameTag',
	GameTagValue = 'octa_flip-GameTagValue',
	GameValue = 'octa_flip-GameValue',
	PlayerAtPosition = 'octa_flip-PlayerAtPosition',
	PlayerAtPositionValue = 'octa_flip-PlayerAtPositionValue',
	PlayerInGame = 'octa_flip-PlayerInGame',
	PlayerInGameValue = 'octa_flip-PlayerInGameValue',
	Tile = 'octa_flip-Tile',
	TileValue = 'octa_flip-TileValue',
	AddressToUsername = 'octa_flip-AddressToUsername',
	AddressToUsernameValue = 'octa_flip-AddressToUsernameValue',
	Player = 'octa_flip-Player',
	PlayerValue = 'octa_flip-PlayerValue',
	UsernameToAddress = 'octa_flip-UsernameToAddress',
	UsernameToAddressValue = 'octa_flip-UsernameToAddressValue',
	GameCreated = 'octa_flip-GameCreated',
	GameCreatedValue = 'octa_flip-GameCreatedValue',
	GameEnded = 'octa_flip-GameEnded',
	GameEndedValue = 'octa_flip-GameEndedValue',
	GameStarted = 'octa_flip-GameStarted',
	GameStartedValue = 'octa_flip-GameStartedValue',
	TileClaim = 'octa_flip-TileClaim',
	TileClaimValue = 'octa_flip-TileClaimValue',
	PlayerBirthed = 'octa_flip-PlayerBirthed',
	PlayerBirthedValue = 'octa_flip-PlayerBirthedValue',
	PlayerJoined = 'octa_flip-PlayerJoined',
	PlayerJoinedValue = 'octa_flip-PlayerJoinedValue',
}