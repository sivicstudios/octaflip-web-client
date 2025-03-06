import { DojoProvider, DojoCall } from "@dojoengine/core";
import { Account, AccountInterface, BigNumberish, CairoOption, CairoCustomEnum, ByteArray } from "starknet";
import * as models from "./models.gen";

export function setupWorld(provider: DojoProvider) {

	const build_actions_claimTile_calldata = (gameId: BigNumberish, x: BigNumberish, y: BigNumberish): DojoCall => {
		return {
			contractName: "actions",
			entrypoint: "claim_tile",
			calldata: [gameId, x, y],
		};
	};

	const actions_claimTile = async (snAccount: Account | AccountInterface, gameId: BigNumberish, x: BigNumberish, y: BigNumberish) => {
		try {
			return await provider.execute(
				snAccount,
				build_actions_claimTile_calldata(gameId, x, y),
				"octa_flip",
			);
		} catch (error) {
			console.error(error);
			throw error;
		}
	};

	const build_actions_claimTileCompetitive_calldata = (gameId: BigNumberish, x: BigNumberish, y: BigNumberish): DojoCall => {
		return {
			contractName: "actions",
			entrypoint: "claim_tile_competitive",
			calldata: [gameId, x, y],
		};
	};

	const actions_claimTileCompetitive = async (snAccount: Account | AccountInterface, gameId: BigNumberish, x: BigNumberish, y: BigNumberish) => {
		try {
			return await provider.execute(
				snAccount,
				build_actions_claimTileCompetitive_calldata(gameId, x, y),
				"octa_flip",
			);
		} catch (error) {
			console.error(error);
			throw error;
		}
	};

	const build_actions_competitiveGameWinner_calldata = (gameId: BigNumberish): DojoCall => {
		return {
			contractName: "actions",
			entrypoint: "competitive_game_winner",
			calldata: [gameId],
		};
	};

	const actions_competitiveGameWinner = async (gameId: BigNumberish) => {
		try {
			return await provider.call("octa_flip", build_actions_competitiveGameWinner_calldata(gameId));
		} catch (error) {
			console.error(error);
			throw error;
		}
	};

	const build_actions_createCompetitiveGame_calldata = (gridSize: BigNumberish, duration: BigNumberish): DojoCall => {
		return {
			contractName: "actions",
			entrypoint: "create_competitive_game",
			calldata: [gridSize, duration],
		};
	};

	const actions_createCompetitiveGame = async (snAccount: Account | AccountInterface, gridSize: BigNumberish, duration: BigNumberish) => {
		try {
			return await provider.execute(
				snAccount,
				build_actions_createCompetitiveGame_calldata(gridSize, duration),
				"octa_flip",
			);
		} catch (error) {
			console.error(error);
			throw error;
		}
	};

	const build_actions_createGame_calldata = (): DojoCall => {
		return {
			contractName: "actions",
			entrypoint: "create_game",
			calldata: [],
		};
	};

	const actions_createGame = async (snAccount: Account | AccountInterface) => {
		try {
			return await provider.execute(
				snAccount,
				build_actions_createGame_calldata(),
				"octa_flip",
			);
		} catch (error) {
			console.error(error);
			throw error;
		}
	};

	const build_actions_gameWinner_calldata = (gameId: BigNumberish): DojoCall => {
		return {
			contractName: "actions",
			entrypoint: "game_winner",
			calldata: [gameId],
		};
	};

	const actions_gameWinner = async (gameId: BigNumberish) => {
		try {
			return await provider.call("octa_flip", build_actions_gameWinner_calldata(gameId));
		} catch (error) {
			console.error(error);
			throw error;
		}
	};

	const build_actions_joinCompetitiveGame_calldata = (gameId: BigNumberish): DojoCall => {
		return {
			contractName: "actions",
			entrypoint: "join_competitive_game",
			calldata: [gameId],
		};
	};

	const actions_joinCompetitiveGame = async (snAccount: Account | AccountInterface, gameId: BigNumberish) => {
		try {
			return await provider.execute(
				snAccount,
				build_actions_joinCompetitiveGame_calldata(gameId),
				"octa_flip",
			);
		} catch (error) {
			console.error(error);
			throw error;
		}
	};

	const build_actions_joinGame_calldata = (gameId: BigNumberish): DojoCall => {
		return {
			contractName: "actions",
			entrypoint: "join_game",
			calldata: [gameId],
		};
	};

	const actions_joinGame = async (snAccount: Account | AccountInterface, gameId: BigNumberish) => {
		try {
			return await provider.execute(
				snAccount,
				build_actions_joinGame_calldata(gameId),
				"octa_flip",
			);
		} catch (error) {
			console.error(error);
			throw error;
		}
	};

	const build_actions_playersTilesFlipped_calldata = (gameId: BigNumberish): DojoCall => {
		return {
			contractName: "actions",
			entrypoint: "players_tiles_flipped",
			calldata: [gameId],
		};
	};

	const actions_playersTilesFlipped = async (gameId: BigNumberish) => {
		try {
			return await provider.call("octa_flip", build_actions_playersTilesFlipped_calldata(gameId));
		} catch (error) {
			console.error(error);
			throw error;
		}
	};

	const build_actions_startAndEndTime_calldata = (gameId: BigNumberish): DojoCall => {
		return {
			contractName: "actions",
			entrypoint: "start_and_end_time",
			calldata: [gameId],
		};
	};

	const actions_startAndEndTime = async (gameId: BigNumberish) => {
		try {
			return await provider.call("octa_flip", build_actions_startAndEndTime_calldata(gameId));
		} catch (error) {
			console.error(error);
			throw error;
		}
	};

	const build_actions_startCompetitiveGame_calldata = (gameId: BigNumberish): DojoCall => {
		return {
			contractName: "actions",
			entrypoint: "start_competitive_game",
			calldata: [gameId],
		};
	};

	const actions_startCompetitiveGame = async (snAccount: Account | AccountInterface, gameId: BigNumberish) => {
		try {
			return await provider.execute(
				snAccount,
				build_actions_startCompetitiveGame_calldata(gameId),
				"octa_flip",
			);
		} catch (error) {
			console.error(error);
			throw error;
		}
	};

	const build_actions_startGame_calldata = (gameId: BigNumberish): DojoCall => {
		return {
			contractName: "actions",
			entrypoint: "start_game",
			calldata: [gameId],
		};
	};

	const actions_startGame = async (snAccount: Account | AccountInterface, gameId: BigNumberish) => {
		try {
			return await provider.execute(
				snAccount,
				build_actions_startGame_calldata(gameId),
				"octa_flip",
			);
		} catch (error) {
			console.error(error);
			throw error;
		}
	};



	return {
		actions: {
			claimTile: actions_claimTile,
			buildClaimTileCalldata: build_actions_claimTile_calldata,
			claimTileCompetitive: actions_claimTileCompetitive,
			buildClaimTileCompetitiveCalldata: build_actions_claimTileCompetitive_calldata,
			competitiveGameWinner: actions_competitiveGameWinner,
			buildCompetitiveGameWinnerCalldata: build_actions_competitiveGameWinner_calldata,
			createCompetitiveGame: actions_createCompetitiveGame,
			buildCreateCompetitiveGameCalldata: build_actions_createCompetitiveGame_calldata,
			createGame: actions_createGame,
			buildCreateGameCalldata: build_actions_createGame_calldata,
			gameWinner: actions_gameWinner,
			buildGameWinnerCalldata: build_actions_gameWinner_calldata,
			joinCompetitiveGame: actions_joinCompetitiveGame,
			buildJoinCompetitiveGameCalldata: build_actions_joinCompetitiveGame_calldata,
			joinGame: actions_joinGame,
			buildJoinGameCalldata: build_actions_joinGame_calldata,
			playersTilesFlipped: actions_playersTilesFlipped,
			buildPlayersTilesFlippedCalldata: build_actions_playersTilesFlipped_calldata,
			startAndEndTime: actions_startAndEndTime,
			buildStartAndEndTimeCalldata: build_actions_startAndEndTime_calldata,
			startCompetitiveGame: actions_startCompetitiveGame,
			buildStartCompetitiveGameCalldata: build_actions_startCompetitiveGame_calldata,
			startGame: actions_startGame,
			buildStartGameCalldata: build_actions_startGame_calldata,
		},
	};
}