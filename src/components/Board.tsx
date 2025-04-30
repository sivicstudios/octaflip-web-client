import { useCallback, useEffect, useRef, useState } from "react";
import { useLazyQuery, useSubscription } from "@apollo/client";
import { useNavigate, useParams } from "react-router";
import {
  QUERY_PLAYER_IN_GAME,
  QUERY_SINGLE_GAME,
  QUERY_SINGLE_TILE,
  QUERY_TILES_BY_COLOR,
  QUERY_TILES_OF_GAME,
  QUERY_TILE_CLAIMER,
} from "../utils/queries";
import { useAccount } from "@starknet-react/core";
import { useDojoSDK } from "@dojoengine/sdk/react";
import { getEvents, hexToAscii } from "@dojoengine/utils";
import {
  getEmittedEventKeys,
  getEmittedEventModel,
  getModelFromModelMapping,
  parseError,
} from "../utils/helpers";
import { CountdownTimer } from "./Countdown";
import { GAME_STATUS, GRID_SIZE, HEX_GAME_HOUSE } from "../utils/constants";
import { EVENT_MESSAGE_UPDATED_SUBSCRIPTION } from "../utils/subscriptions";
import { Game, ModelsMapping, Tile } from "../dojo/typescript/models.gen";
import { toast } from "sonner";
import AnimatingBackgroundLayout from "./AnimatingBackground";
import MainButton from "./MainButton";
import crownPNG from "../assets/images/crown.png";
import { ChevronsLeft, ChevronsRight } from "lucide-react";
import { ConnectWalletToast } from "./ConnectWalletToast";
import { useGlobalStore } from "../store/globalStore";
import GameTile from "./Tile";

const Board = () => {
  const { gameId } = useParams();

  const [starting, setStarting] = useState(false);

  const navigate = useNavigate();
  const startButtonRef = useRef<HTMLButtonElement>(null);

  const { account } = useAccount();
  const { client } = useDojoSDK();

  const setTiles = useGlobalStore((state) => state.setValue);
  const setBulkTiles = useGlobalStore((state) => state.setBulkValues);
  const clearPreviousTilesFromStore = useGlobalStore(
    (state) => state.clearStore
  );

  const [queryGameData, { data: gameData }] = useLazyQuery(QUERY_SINGLE_GAME, {
    variables: { gameId },
  });

  const [queryTilesOfGame, { data: tilesOfGameData }] = useLazyQuery(
    QUERY_TILES_OF_GAME,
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
    QUERY_PLAYER_IN_GAME,
    {
      variables: { gameId, player_address: account?.address },
    }
  );

  const [queryTileClaimer, { data: _ }] = useLazyQuery(QUERY_TILE_CLAIMER);

  const xCoord = Array.from({ length: GRID_SIZE }, (_, i) => Number(i));
  const yCoord = Array.from({ length: GRID_SIZE }, (_, i) => Number(i));

  const game = gameData?.octaFlipGameModels?.edges[0]?.node;
  const gameStatus = hexToAscii(game?.status ?? "0x");
  const gameStartTime = parseInt(game?.starts_at ?? 0);
  const gameDuration = parseInt(game?.duration ?? 0);
  const gameIsOngoing = gameStatus == GAME_STATUS.ONGOING;
  const playerInGame =
    playerInGameData?.octaFlipPlayerInGameModels?.edges[0]?.node ?? null;

  const greenTilesCount = greenTilesCountData?.octaFlipTileModels?.totalCount;
  const yellowTilesCount = yellowTilesCountData?.octaFlipTileModels?.totalCount;

  const tilesOfGame = tilesOfGameData?.octaFlipTileModels?.edges;

  async function startGame() {
    if (!account) {
      toast.custom((id) => <ConnectWalletToast id={id} />);
      return;
    }

    if (!gameId) {
      toast.error("Invalid or empty game Id");
      return;
    }

    const game: Game = await client.GameActions.getGameData(gameId);

    if (parseInt(game.number_of_players.toString()) < 2) {
      toast.error(
        "You're the only one here. Invite another player to be able start game"
      );
      return;
    }

    try {
      setStarting(true);
      const { transaction_hash } = await client.GameActions.startGame(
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
        throw tx;
      }
    } catch (e: any) {
      if (parseError(e)) toast.error(parseError(e));
    } finally {
      setStarting(false);
    }
  }

  const claimTile = useCallback(
    async (x: string, y: string, playerColor: string) => {
      if (!account) {
        toast.custom((id) => <ConnectWalletToast id={id} />);
        return;
      }

      if (!gameId) {
        toast.error("Invalid or empty game Id");
        return;
      }

      try {
        setTiles(`${x}${y}`, playerColor);

        const tileClaimerData = await queryTileClaimer({
          variables: { gameId, x: Number(x), y: Number(y) },
        });
        const tileClaimer =
          tileClaimerData?.data?.octaFlipTileModels?.edges[0]?.node?.claimed;

        // Don't send the transaction if player has already claimed tile
        if (tileClaimer == account?.address) return;

        const claim = await client.GameActions.claimTile(account, gameId, x, y);

        const transaction_hash = claim?.transaction_hash;

        getEvents(
          await account.waitForTransaction(transaction_hash, {
            retryInterval: 100,
          })
        );

        const tx = await account.getTransactionReceipt(transaction_hash);

        // Revert tile if tx failed
        // TODO: Get prev tile color from Tile
        if (!tx.isSuccess()) {
          if (playerColor == HEX_GAME_HOUSE.GREEN) {
            setTiles(`${x}${y}`, HEX_GAME_HOUSE.YELLOW);
          } else {
            setTiles(`${x}${y}`, HEX_GAME_HOUSE.GREEN);
          }
        }
      } catch (e: any) {
        if (parseError(e)) toast.error(parseError(e));
      }
    },
    [account, gameId]
  );

  const { data } = useSubscription(EVENT_MESSAGE_UPDATED_SUBSCRIPTION);
  const eventEmitted = getEmittedEventModel(data);
  const emittedEventKeys = getEmittedEventKeys(data);

  useEffect(() => {
    if (tilesOfGame) {
      const entries = tilesOfGame.map((tile: { node: Tile }) => [
        `${tile.node.x}${tile.node.y}`,
        tile.node.color.toString(),
      ]);
      setBulkTiles(entries);
    }
  }, [tilesOfGame]);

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
      queryYellowTilesCount();
      queryGreenTilesCount();

      const x = emittedEventKeys[2];
      const y = emittedEventKeys[3];
      const color = emittedEventKeys[4];

      setTiles(`${parseInt(x)}${parseInt(y)}`, color);
    }

    if (
      eventEmitted == getModelFromModelMapping(ModelsMapping.GameEnded) &&
      emittedEventKeys[0] == gameId
    ) {
      queryGameData();
    }
  }, [eventEmitted, emittedEventKeys]);

  useEffect(() => {
    startButtonRef.current?.focus();
    clearPreviousTilesFromStore();
  }, []);

  return (
    <AnimatingBackgroundLayout>
      <div className="font-major min-w-[300px] min-h-[300px] mb-10 h-full w-full  max-w-[640px] flex flex-col space-y-6 relative">
        <div className="flex justify-center items-end">
          <img src={crownPNG} />
          <p className="text-white text-center">
            <span className="text-amber-500 underline">Game ID:</span>{" "}
            {gameId ?? "0x"}
          </p>
          <img src={crownPNG} />
        </div>
        <div className="w-full mx-auto flex items-center justify-center">
          {gameStatus == GAME_STATUS.WAITING && (
            <div className="text-center animate-pulse text-amber-400 text-3xl ">
              Waiting for game to start...
            </div>
          )}
          {gameStatus == GAME_STATUS.ONGOING && (
            <div className="text-5xl">
              <CountdownTimer
                startTime={gameStartTime}
                duration={gameDuration}
              />
            </div>
          )}
          {gameStatus == GAME_STATUS.ENDED && (
            <div className="flex flex-col justify-center items-center">
              {" "}
              <div className="text-white animate-pulse text-center text-3xl ">
                Game has ended!
              </div>
              <div className="flex justify-center items-center mt-5 gap-2 animate-bounce">
                <ChevronsRight color="white" />
                <a
                  href={`/#/game/${gameId}`}
                  className={`text-center text-white underline cursor-pointer`}
                >
                  View game stats
                </a>
                <ChevronsLeft color="white" />
              </div>
            </div>
          )}

          {gameStatus &&
            gameStatus != GAME_STATUS.WAITING &&
            gameStatus != GAME_STATUS.ONGOING &&
            gameStatus != GAME_STATUS.ENDED && (
              <div className="text-white text-3xl ">Game does not exist!</div>
            )}
        </div>
        <div className="w-full h-full grid grid-cols-8 gap-1 md:gap-2 relative rounded-md border-8">
          {!gameIsOngoing && (
            <div className="absolute cursor-not-allowed inset-0 bg-stone-900/80 z-[100]"></div>
          )}

          {tilesOfGame &&
            yCoord.map((y) =>
              xCoord.map((x) => (
                <GameTile
                  key={x + y}
                  x={x}
                  y={y}
                  joined={playerInGame?.joined ?? false}
                  playerColor={playerInGame?.color}
                  claimTile={claimTile}
                />
              ))
            )}
        </div>

        <div className="w-full gap-1 flex flex-row space-x-2 items-between justify-center px-2">
          <div
            className={`flex w-[50%] gap-2 ${
              playerInGame?.color == HEX_GAME_HOUSE.GREEN ? "animate-pulse" : ""
            }  flex-nowrap border border-lime-500 rounded px-2 py-2 justify-center items-start space-y-2 space-x-0 sm:space-y-0 sm:space-x-2`}
          >
            <div className="w-full flex flex-col space-y-0">
              <span className="text-[11px] md:text-sm text-right uppercase text-lime-300">
                {playerInGame?.joined
                  ? playerInGame?.color == HEX_GAME_HOUSE.GREEN
                    ? "YOUR EMPIRE"
                    : "OPPOSING EMPIRE"
                  : "GREEN EMPIRE"}
              </span>
              <div className="w-full flex flex-row space-x-3 items-center justify-end">
                <div className="w-auto flex flex-row space-x-1 items-center">
                  <span className="w-1 h-1 rounded bg-lime-300"></span>
                  <span className="text-2xl  text-lime-300">
                    {greenTilesCount}
                  </span>
                </div>
              </div>
            </div>
            <div className="w-13 h-16 rounded shadow-lg transform perspective-1000 bg-gradient-to-br from-green-400 to-green-600"></div>
          </div>

          <div
            className={`flex w-[50%] ${
              playerInGame?.color == HEX_GAME_HOUSE.YELLOW
                ? "animate-pulse"
                : ""
            }  border border-amber-500 rounded px-2 py-2 gap-2 flex-nowrap justify-center items-start space-y-2 space-x-0 sm:space-y-0 sm:space-x-2`}
          >
            <div className="w-13 h-16 rounded shadow-lg transform perspective-1000 bg-gradient-to-br from-yellow-500 to-orange-500"></div>
            <div className="w-full flex flex-col space-y-0">
              <span className="text-[11px] md:text-sm text-left uppercase text-amber-300">
                {playerInGame?.joined
                  ? playerInGame?.color == HEX_GAME_HOUSE.YELLOW
                    ? "YOUR EMPIRE"
                    : "OPPOSING EMPIRE"
                  : "YELLOW EMPIRE"}
              </span>
              <div className="w-full flex flex-row space-x-3 items-center justify-start">
                <div className="w-auto flex flex-row space-x-1 items-center">
                  <span className="w-1 h-1 rounded bg-amber-300"></span>
                  <span className="text-2xl  text-amber-300">
                    {yellowTilesCount}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {game?.pilot &&
          game?.pilot == account?.address &&
          gameStatus == GAME_STATUS.WAITING && (
            <MainButton
              disabled={starting}
              text={starting ? "STARTING..." : "START"}
              onClick={async () => await startGame()}
              ref={startButtonRef}
            />
          )}
        {gameStatus != GAME_STATUS.ENDED && (
          <div className="flex justify-center items-center mt-5 gap-2 animate-bounce">
            <ChevronsRight color="white" />
            <a
              href={`/#/game/${gameId}`}
              className={`text-center text-white underline cursor-pointer`}
            >
              View game stats
            </a>
            <ChevronsLeft color="white" />
          </div>
        )}

        {gameStatus == GAME_STATUS.ENDED && (
          <div className="flex flex-col justify-center items-center mt-10 px-2">
            <p className="text-amber-300 w-full text-center animate-pulse">
              "Reclaim the glory. Flip again!"
            </p>{" "}
            <div className="flex w-full gap-2 justify-center items-center">
              <MainButton
                noArrow={true}
                text="New game"
                onClick={() => navigate("/new")}
              />
              <MainButton
                noArrow={true}
                text="Join game"
                onClick={() => navigate("/join")}
              />
            </div>
          </div>
        )}
      </div>
    </AnimatingBackgroundLayout>
  );
};
export default Board;
