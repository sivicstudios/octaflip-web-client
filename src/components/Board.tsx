import { useEffect, useState } from "react";
import player_avatar from "./../assets/images/user.png";
import { useLazyQuery, useQuery, useSubscription } from "@apollo/client";
import { useNavigate, useParams } from "react-router";
import Header from "./Header";
import {
  QUERY_PLAYERS_IN_GAME,
  QUERY_PLAYER_IN_COMPETITIVE_GAME,
  QUERY_SINGLE_COMPETITIVE_GAME,
  QUERY_TILES_BY_COLOR,
  QUERY_TILES_OF_COMPETITIVE_GAME,
  QUERY_TILE_CLAIMER,
} from "../utils/queries";
import { useAccount } from "@starknet-react/core";
import { toast } from "react-toastify";
import { useDojoSDK } from "@dojoengine/sdk/react";
import { getEvents, hexToAscii } from "@dojoengine/utils";
import {
  extractErrorMessageFromJSONRPCError,
  getEmittedEventKeys,
  getEmittedEventModel,
  getModelFromModelMapping,
} from "../utils/helpers";
import { CountdownTimer } from "./Countdown";
import Tile from "./Tile";
import { GAME_STATUS, GRID_SIZE, HEX_GAME_HOUSE } from "../utils/constants";
import { EVENT_MESSAGE_UPDATED_SUBSCRIPTION } from "../utils/subscriptions";
import { ModelsMapping } from "../dojo/typescript/models.gen";
import Button from "./Button";
import Footer from "./Footer";

const Board = () => {
  const { gameId } = useParams();

  const [starting, setStarting] = useState(false);

  const { account } = useAccount();
  const { client } = useDojoSDK();

  const [queryGameData, { data: gameData }] = useLazyQuery(
    QUERY_SINGLE_COMPETITIVE_GAME,
    {
      variables: { gameId },
    }
  );

  const [queryTilesOfGame, { data: tilesOfGameData }] = useLazyQuery(
    QUERY_TILES_OF_COMPETITIVE_GAME,
    {
      variables: { gameId },
    }
  );

  const [queryGreenTilesCount, { data: greenTilesCountData }] = useLazyQuery(
    QUERY_TILES_BY_COLOR,
    {
      variables: { gameId, color: HEX_GAME_HOUSE.GREEN },
    }
  );

  const [queryYellowTilesCount, { data: yellowTilesCountData }] = useLazyQuery(
    QUERY_TILES_BY_COLOR,
    {
      variables: { gameId, color: HEX_GAME_HOUSE.YELLOW },
    }
  );

  const [queryPlayerInGame, { data: playerInGameData }] = useLazyQuery(
    QUERY_PLAYER_IN_COMPETITIVE_GAME,
    {
      variables: { gameId, player_address: account?.address },
    }
  );

  const [queryTileClaimer, { data: _ }] = useLazyQuery(QUERY_TILE_CLAIMER);

  const xCoord = Array.from({ length: GRID_SIZE }, (_, i) => Number(i + 1));
  const yCoord = Array.from({ length: GRID_SIZE }, (_, i) => Number(i + 1));

  const game = gameData?.octaFlipCompetitiveGameModels?.edges[0]?.node;
  const gameStatus = hexToAscii(game?.status ?? "0x");
  const gameStartTime = parseInt(game?.starts_at ?? 0);
  const gameDuration = parseInt(game?.duration ?? 0);
  const gameIsOngoing = gameStatus == GAME_STATUS.ONGOING;
  const playerInGame =
    playerInGameData?.octaFlipPlayerInCompetitiveGameModels?.edges[0]?.node ??
    null;

  const greenTilesCount =
    greenTilesCountData?.octaFlipTileCompetitiveModels?.totalCount;
  const yellowTilesCount =
    yellowTilesCountData?.octaFlipTileCompetitiveModels?.totalCount;

  const tilesOfGame = tilesOfGameData?.octaFlipTileCompetitiveModels?.edges;

  async function startGame() {
    if (!account) {
      toast.error("Account not connected");
      return;
    }

    if (!gameId) {
      toast.error("Invalid or empty game Id");
      return;
    }

    if (game?.number_of_players < 2) {
      toast.error("Need atleast two players to start");
      return;
    }

    try {
      setStarting(true);
      const { transaction_hash } = await client.actions.startCompetitiveGame(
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
        toast.error("Failed to start game");
        throw new Error("Failed to start game");
      }
    } catch (e: any) {
      const errorMessage = extractErrorMessageFromJSONRPCError(
        JSON.stringify(e)
      );
      toast.error(errorMessage);
      console.error(e);
    } finally {
      setStarting(false);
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
      const tileClaimerData = await queryTileClaimer({
        variables: { gameId, x: Number(x), y: Number(y) },
      });
      const tileClaimer =
        tileClaimerData?.data?.octaFlipTileCompetitiveModels?.edges[0]?.node
          ?.claimed;

      // Don't send the transaction of player has already claimed tile
      if (tileClaimer == account?.address) return;

      const claim = await client.actions.claimTileCompetitive(
        account,
        gameId,
        x,
        y
      );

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
      queryGameData();
      queryTilesOfGame();
      queryGreenTilesCount();
      queryYellowTilesCount();
      queryPlayerInGame();
    }
  }, [gameId, gameIsOngoing]);

  useEffect(() => {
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
      queryYellowTilesCount();
      queryGreenTilesCount();
    }

    if (
      eventEmitted ==
        getModelFromModelMapping(ModelsMapping.CompetitiveGameEnded) &&
      emittedEventKeys[0] == gameId
    ) {
      queryGameData();
    }
  }, [eventEmitted, emittedEventKeys]);

  return (
    <>
      <Header />
      <div className="bg-stone-900 flex justify-center pt-[50px] pb-[150px] w-full h-full">
        <div
          className={`min-w-[300px] min-h-[300px] h-full w-full  max-w-[640px] flex flex-col space-y-6 relative`}
        >
          <div className="w-full mx-auto flex items-center justify-center">
            {gameStatus == GAME_STATUS.WAITING && (
              <Button disabled={true} text="Waiting for game to start..." />
            )}
            {gameStatus == GAME_STATUS.ONGOING && (
              <div className="font-black text-5xl">
                <CountdownTimer
                  startTime={gameStartTime}
                  duration={gameDuration}
                />
              </div>
            )}
            {gameStatus == GAME_STATUS.ENDED && (
              <div className="text-white text-3xl font-black">
                Game has ended!
              </div>
            )}
            {gameStatus != GAME_STATUS.WAITING &&
              gameStatus != GAME_STATUS.ONGOING &&
              gameStatus != GAME_STATUS.ENDED && (
                <div className="text-white text-3xl font-black">
                  Game does not exist!
                </div>
              )}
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
                  {playerInGame?.joined
                    ? playerInGame?.color == HEX_GAME_HOUSE.GREEN
                      ? "YOURS (YOU)"
                      : "OPPONENT"
                    : "GREEN HOUSE"}
                </span>
                <div className="w-full flex flex-row space-x-3 items-center justify-start">
                  <div className="w-auto flex flex-row space-x-1 items-center">
                    <span className="w-2 h-2 rounded bg-lime-300"></span>
                    <span className="text-xs font-bold text-lime-300">
                      {greenTilesCount}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {game?.pilot &&
              game?.pilot == account?.address &&
              gameStatus == GAME_STATUS.WAITING && (
                <Button
                  disabled={starting}
                  text={starting ? "STARTING..." : "START"}
                  onClick={async () => await startGame()}
                />
              )}
            <div className="flex flex-col sm:flex-row justify-center sm:justify-start items-center space-y-2 space-x-0 sm:space-y-0 sm:space-x-2">
              <div className="w-12 h-12 rounded-full bg-amber-300 border-2 border-amber-600 flex-none">
                <img src={player_avatar} className="w-full h-full" />
              </div>
              <div className="w-full flex flex-col space-y-0">
                <span className="text-sm uppercase font-semibold text-stone-200">
                  {playerInGame?.joined
                    ? playerInGame?.color == HEX_GAME_HOUSE.YELLOW
                      ? "YOURS (YOU)"
                      : "OPPONENT"
                    : "YELLOW HOUSE"}
                </span>
                <div className="w-full flex flex-row space-x-3 items-center justify-start">
                  <div className="w-auto flex flex-row space-x-1 items-center">
                    <span className="w-2 h-2 rounded bg-amber-300"></span>
                    <span className="text-xs font-bold text-amber-300">
                      {yellowTilesCount}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <a
            href={`/#/game/${gameId}`}
            className="w-full text-center text-white underline cursor-pointer mt-5"
          >
            View game dashboard
          </a>
        </div>
      </div>

      <Footer />
    </>
  );
};
export default Board;
