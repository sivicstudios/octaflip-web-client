import { useEffect, useState } from "react";
import player_avatar from "./../assets/images/user.png";
import { useLazyQuery, useQuery, useSubscription } from "@apollo/client";
import { useParams } from "react-router";
import Header from "./Header";
import {
  QUERY_FLIPPED_TILES_COUNT,
  QUERY_PLAYERS_IN_GAME,
  QUERY_PLAYER_AT_POSITION,
  QUERY_SINGLE_GAME,
  QUERY_TILES_OF_GAME,
} from "../utils/queries";
import { useAccount } from "@starknet-react/core";
import { toast } from "react-toastify";
import { useDojoSDK } from "@dojoengine/sdk/react";
import { getEvents } from "@dojoengine/utils";
import {
  extractErrorMessageFromJSONRPCError,
  getEmittedEventKeys,
  getEmittedEventModel,
  getModelFromModelMapping,
} from "../utils/helpers";
import { CountdownTimer } from "./Countdown";
import Tile from "./Tile";
import { GAME_PLAY_DURATION_IN_SECONDS, GRID_SIZE } from "../utils/constants";
import { EVENT_MESSAGE_UPDATED_SUBSCRIPTION } from "../utils/subscriptions";
import { ModelsMapping } from "../dojo/typescript/models.gen";

const Board = () => {
  const { gameId } = useParams();

  const { account } = useAccount();
  const { client } = useDojoSDK();

  let playerGreenFlipCount = 0;
  let playerYellowFlipCount = 0;

  const [gameStartTime, setGameStartTime] = useState(null);

  // Get game state
  const [queryGameData, { data: gameData }] = useLazyQuery(QUERY_SINGLE_GAME, {
    variables: { gameId },
  });

  // Get players in game
  const [queryPlayersInGame, { data: playersInGameData }] = useLazyQuery(
    QUERY_PLAYERS_IN_GAME,
    {
      variables: { gameId },
    }
  );

  const [queryTilesOfGame, { data: tilesOfGameData }] = useLazyQuery(
    QUERY_TILES_OF_GAME,
    {
      variables: { gameId },
      // fetchPolicy: "network-only", // Used for first execution
      // nextFetchPolicy: "cache-first",
    }
  );

  const xCoord = Array.from({ length: GRID_SIZE }, (_, i) => Number(i + 1));
  const yCoord = Array.from({ length: GRID_SIZE }, (_, i) => Number(i + 1));

  const game = gameData?.octaFlipGameModels?.edges[0]?.node;
  const gameIsOngoing = game?.is_live;
  const playersInGame = playersInGameData?.octaFlipPlayerInGameModels?.edges;
  const playerGreen =
    playersInGame?.length > 1 ? playersInGame[0].node.player_address : "0x0";
  const playerYellow =
    playersInGame?.length > 1 ? playersInGame[1].node.player_address : "0x0";
  const waiting = playersInGame?.length < 2 ? true : false;
  const tilesOfGame = tilesOfGameData?.octaFlipTileModels?.edges;

  const [queryFlippedTiles1, { data: flippedTilesCount1 }] = useLazyQuery(
    QUERY_FLIPPED_TILES_COUNT,
    {
      variables: { gameId, player_address: playerGreen },
    }
  );

  const [queryFlippedTiles2, { data: flippedTilesCount2 }] = useLazyQuery(
    QUERY_FLIPPED_TILES_COUNT,
    {
      variables: { gameId, player_address: playerYellow },
    }
  );

  playerGreenFlipCount = flippedTilesCount2?.octaFlipTileModels?.totalCount;
  playerYellowFlipCount = flippedTilesCount1?.octaFlipTileModels?.totalCount;

  async function getGameStartTime(gameId: string) {
    try {
      const time = await client.actions.startAndEndTime(gameId);
      const gameStartTime = Number(parseInt(time["0"]));
      setGameStartTime(gameStartTime);
    } catch (e: any) {
      const errorMessage = extractErrorMessageFromJSONRPCError(
        JSON.stringify(e)
      );
      toast.error(errorMessage);
      console.error(e);
    }
  }

  async function startGame() {
    if (!account) {
      toast.error("Account not connected");
      return;
    }

    if (!gameId) {
      toast.error("Invalid or empty game Id");
      return;
    }

    try {
      const { transaction_hash } = await client.actions.startGame(
        account,
        gameId
      );

      getEvents(
        await account.waitForTransaction(transaction_hash, {
          retryInterval: 100,
        })
      );

      const tx = await account.getTransactionReceipt(transaction_hash);

      if (!tx.isSuccess()) {
        toast.error("Failed to join");
        throw new Error("Failed to join game");
      }
    } catch (e: any) {
      const errorMessage = extractErrorMessageFromJSONRPCError(
        JSON.stringify(e)
      );
      toast.error(errorMessage);
      console.error(e);
    }
  }

  async function claimTile(x: string, y: string) {
    if (!account) {
      toast.error("Account not connected");
      return;
    }

    if (!gameId) {
      toast.error("Invalid or empty game Id");
      return;
    }

    try {
      const claim = await client.actions.claimTile(account, gameId, x, y);

      const transaction_hash = claim.transaction_hash;
      getEvents(
        await account.waitForTransaction(transaction_hash, {
          retryInterval: 100,
        })
      );

      const tx = await account.getTransactionReceipt(transaction_hash);
      if (!tx.isSuccess()) {
        toast.error("Failed to claim tile");
        throw new Error("Failed to claim tile");
      }
    } catch (e: any) {
      const errorMessage = extractErrorMessageFromJSONRPCError(
        JSON.stringify(e)
      );
      toast.error(errorMessage);
    }
  }

  const { data } = useSubscription(EVENT_MESSAGE_UPDATED_SUBSCRIPTION);
  const eventEmitted = getEmittedEventModel(data);
  const emittedEventKeys = getEmittedEventKeys(data);

  useEffect(() => {
    if (gameId) {
      getGameStartTime(gameId);
      queryGameData();
      queryTilesOfGame();
      queryFlippedTiles1();
      queryFlippedTiles2();
    }
  }, [gameId, gameIsOngoing]);

  useEffect(() => {
    queryPlayersInGame();
    if (
      eventEmitted == getModelFromModelMapping(ModelsMapping.GameStarted) &&
      emittedEventKeys[0] == gameId
    ) {
      queryGameData();
    }

    if (
      eventEmitted == getModelFromModelMapping(ModelsMapping.TileClaim) &&
      emittedEventKeys[0] == gameId
    ) {
      queryTilesOfGame();
      queryFlippedTiles1();
      queryFlippedTiles2();
    }

    if (
      eventEmitted == getModelFromModelMapping(ModelsMapping.GameEnded) &&
      emittedEventKeys[0] == gameId
    ) {
      queryGameData();
    }
  }, [eventEmitted, emittedEventKeys]);

  return (
    <>
      <Header />
      <div className="bg-stone-900 flex justify-center pt-[150px] w-full min-h-screen h-full">
        <div
          className={`min-w-[300px] min-h-[300px] h-full w-full max-h-[640px] max-w-[640px] flex flex-col space-y-6 relative`}
        >
          <div className="w-full mx-auto flex items-center justify-center">
            <button
              type="button"
              onClick={async () => await startGame()}
              disabled={waiting || gameIsOngoing}
              className={`w-[200px] text-2xl p-4 text-center font-black text-stone-100 bg-stone-600 rounded-xl border-2 border-stone-600 shadow-inner`}
            >
              {waiting
                ? "Waiting for opponent"
                : gameIsOngoing
                ? "Game is ongoing..."
                : "Start"}
            </button>
          </div>
          <div
            className={`w-full h-full bg-stone-200 grid grid-cols-8 gap-1 md:gap-2 relative rounded-md border-8`}
          >
            {!gameIsOngoing && (
              <div className="absolute cursor-not-allowed inset-0 bg-stone-900/80 z-[9999]"></div>
            )}
            {xCoord.map((x) =>
              yCoord.map((y) => (
                <Tile
                  key={x + y}
                  x={x - 1}
                  y={y - 1}
                  claimTile={claimTile}
                  tilesOfGame={tilesOfGame ? tilesOfGame : null}
                  playerAddress={account ? account.address : null}
                  playerGreen={
                    playersInGame
                      ? playersInGame[1]?.node?.player_address
                      : null
                  }
                  playerYellow={
                    playersInGame
                      ? playersInGame[0]?.node?.player_address
                      : null
                  }
                />
              ))
            )}
          </div>
          <div className="w-full flex flex-row space-x-2 items-center justify-between">
            <div className="flex flex-col sm:flex-row justify-center sm:justify-start items-center space-y-2 space-x-0 sm:space-y-0 sm:space-x-2">
              <div className="w-12 h-12 rounded-full bg-lime-300 border-2 border-lime-600 flex-none">
                <img src={player_avatar} className="w-full h-full" />
              </div>
              <div className="w-full flex flex-col space-y-0">
                <span className="text-sm uppercase font-semibold text-stone-200">
                  You (Player 1)
                </span>
                <div className="w-full flex flex-row space-x-3 items-center justify-start">
                  <div className="w-auto flex flex-row space-x-1 items-center">
                    <span className="w-2 h-2 rounded bg-lime-300"></span>
                    <span className="text-xs font-bold text-lime-300">
                      {playerGreenFlipCount}
                    </span>
                  </div>
                </div>
              </div>
            </div>
            <CountdownTimer
              startTime={gameStartTime}
              duration={GAME_PLAY_DURATION_IN_SECONDS}
              playersInGame={playersInGame?.length}
            />

            <div className="flex flex-col sm:flex-row justify-center sm:justify-start items-center space-y-2 space-x-0 sm:space-y-0 sm:space-x-2">
              <div className="w-12 h-12 rounded-full bg-amber-300 border-2 border-amber-600 flex-none">
                <img src={player_avatar} className="w-full h-full" />
              </div>
              <div className="w-full flex flex-col space-y-0">
                <span className="text-sm uppercase font-semibold text-stone-200">
                  Player 2
                </span>
                <div className="w-full flex flex-row space-x-3 items-center justify-start">
                  <div className="w-auto flex flex-row space-x-1 items-center">
                    <span className="w-2 h-2 rounded bg-amber-300"></span>
                    <span className="text-xs font-bold text-amber-300">
                      {playerYellowFlipCount}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};
export default Board;
