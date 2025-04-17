// @ts-nocheck

import { DojoProvider, DojoCall } from "@dojoengine/core";
import { Account, AccountInterface, BigNumberish, CairoOption, CairoCustomEnum, ByteArray } from "starknet";
import * as models from "./models.gen";

export function setupWorld(provider: DojoProvider) {

	const build_GameActions_claimTile_calldata = (gameId: BigNumberish, x: BigNumberish, y: BigNumberish): DojoCall => {
		return {
			contractName: "GameActions",
			entrypoint: "claim_tile",
			calldata: [gameId, x, y],
		};
	};

	const GameActions_claimTile = async (snAccount: Account | AccountInterface, gameId: BigNumberish, x: BigNumberish, y: BigNumberish) => {
		try {
			return await provider.execute(
				snAccount,
				build_GameActions_claimTile_calldata(gameId, x, y),
				"octa_flip",
			);
		} catch (error) {
			console.error(error);
			throw error;
		}
	};

	const build_GameActions_createGame_calldata = (gridSize: BigNumberish, duration: BigNumberish): DojoCall => {
		return {
			contractName: "GameActions",
			entrypoint: "create_game",
			calldata: [gridSize, duration],
		};
	};

	const GameActions_createGame = async (snAccount: Account | AccountInterface, gridSize: BigNumberish, duration: BigNumberish) => {
		try {
			return await provider.execute(
				snAccount,
				build_GameActions_createGame_calldata(gridSize, duration),
				"octa_flip",
			);
		} catch (error) {
			console.error(error);
			throw error;
		}
	};

	const build_GameActions_createNewPlayer_calldata = (username: BigNumberish): DojoCall => {
		return {
			contractName: "GameActions",
			entrypoint: "create_new_player",
			calldata: [username],
		};
	};

	const GameActions_createNewPlayer = async (snAccount: Account | AccountInterface, username: BigNumberish) => {
		try {
			return await provider.execute(
				snAccount,
				build_GameActions_createNewPlayer_calldata(username),
				"octa_flip",
			);
		} catch (error) {
			console.error(error);
			throw error;
		}
	};

	const build_GameActions_gameWinner_calldata = (gameId: BigNumberish): DojoCall => {
		return {
			contractName: "GameActions",
			entrypoint: "game_winner",
			calldata: [gameId],
		};
	};

	const GameActions_gameWinner = async (gameId: BigNumberish) => {
		try {
			return await provider.call("octa_flip", build_GameActions_gameWinner_calldata(gameId));
		} catch (error) {
			console.error(error);
			throw error;
		}
	};

	const build_GameActions_getAddressFromUsername_calldata = (username: BigNumberish): DojoCall => {
		return {
			contractName: "GameActions",
			entrypoint: "get_address_from_username",
			calldata: [username],
		};
	};

	const GameActions_getAddressFromUsername = async (username: BigNumberish) => {
		try {
			return await provider.call("octa_flip", build_GameActions_getAddressFromUsername_calldata(username));
		} catch (error) {
			console.error(error);
			throw error;
		}
	};

	const build_GameActions_getGameData_calldata = (gameId: BigNumberish): DojoCall => {
		return {
			contractName: "GameActions",
			entrypoint: "get_game_data",
			calldata: [gameId],
		};
	};

	const GameActions_getGameData = async (gameId: BigNumberish) => {
		try {
			return await provider.call("octa_flip", build_GameActions_getGameData_calldata(gameId));
		} catch (error) {
			console.error(error);
			throw error;
		}
	};

	const build_GameActions_getUsernameFromAddress_calldata = (address: string): DojoCall => {
		return {
			contractName: "GameActions",
			entrypoint: "get_username_from_address",
			calldata: [address],
		};
	};

	const GameActions_getUsernameFromAddress = async (address: string) => {
		try {
			return await provider.call("octa_flip", build_GameActions_getUsernameFromAddress_calldata(address));
		} catch (error) {
			console.error(error);
			throw error;
		}
	};

	const build_GameActions_joinGame_calldata = (gameId: BigNumberish): DojoCall => {
		return {
			contractName: "GameActions",
			entrypoint: "join_game",
			calldata: [gameId],
		};
	};

	const GameActions_joinGame = async (snAccount: Account | AccountInterface, gameId: BigNumberish) => {
		try {
			return await provider.execute(
				snAccount,
				build_GameActions_joinGame_calldata(gameId),
				"octa_flip",
			);
		} catch (error) {
			console.error(error);
			throw error;
		}
	};

	const build_GameActions_startGame_calldata = (gameId: BigNumberish): DojoCall => {
		return {
			contractName: "GameActions",
			entrypoint: "start_game",
			calldata: [gameId],
		};
	};

	const GameActions_startGame = async (snAccount: Account | AccountInterface, gameId: BigNumberish) => {
		try {
			return await provider.execute(
				snAccount,
				build_GameActions_startGame_calldata(gameId),
				"octa_flip",
			);
		} catch (error) {
			console.error(error);
			throw error;
		}
	};



	return {
		GameActions: {
			claimTile: GameActions_claimTile,
			buildClaimTileCalldata: build_GameActions_claimTile_calldata,
			createGame: GameActions_createGame,
			buildCreateGameCalldata: build_GameActions_createGame_calldata,
			createNewPlayer: GameActions_createNewPlayer,
			buildCreateNewPlayerCalldata: build_GameActions_createNewPlayer_calldata,
			gameWinner: GameActions_gameWinner,
			buildGameWinnerCalldata: build_GameActions_gameWinner_calldata,
			getAddressFromUsername: GameActions_getAddressFromUsername,
			buildGetAddressFromUsernameCalldata: build_GameActions_getAddressFromUsername_calldata,
			getGameData: GameActions_getGameData,
			buildGetGameDataCalldata: build_GameActions_getGameData_calldata,
			getUsernameFromAddress: GameActions_getUsernameFromAddress,
			buildGetUsernameFromAddressCalldata: build_GameActions_getUsernameFromAddress_calldata,
			joinGame: GameActions_joinGame,
			buildJoinGameCalldata: build_GameActions_joinGame_calldata,
			startGame: GameActions_startGame,
			buildStartGameCalldata: build_GameActions_startGame_calldata,
		},
	};
}