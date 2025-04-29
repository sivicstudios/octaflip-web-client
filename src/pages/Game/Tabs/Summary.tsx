import { useLazyQuery, useSubscription } from "@apollo/client";
import { getEvents, hexToAscii, shortenHex } from "@dojoengine/utils";
import { useDojoSDK } from "@dojoengine/sdk/react";
import { getAddress, useAccount, useExplorer } from "@starknet-react/core";
import React, { useEffect, useState } from "react";
import { useParams } from "react-router";
import { toast } from "sonner";
import {
  QUERY_PLAYERS_IN_SPECIFIC_HOUSE_IN_GAME,
  QUERY_SINGLE_GAME,
  QUERY_TILES_BY_COLOR,
  QUERY_TILES_OF_GAME,
  QUERY_TOTAL_TILES_CLAIMED_IN_GAME,
} from "../../../utils/queries";
import { GAME_STATUS, HEX_GAME_HOUSE } from "../../../utils/constants";
import { EVENT_MESSAGE_UPDATED_SUBSCRIPTION } from "../../../utils/subscriptions";
import {
  formatTime,
  getEmittedEventKeys,
  getEmittedEventModel,
  getModelFromModelMapping,
  parseError,
} from "../../../utils/helpers";
import {
  Game,
  ModelsMapping,
  TileClaim,
} from "../../../dojo/typescript/models.gen";
import AnimatingBackgroundLayout from "../../../components/AnimatingBackground";
import { CountdownTimer } from "../../../components/Countdown";
import { ConnectWalletToast } from "../../../components/ConnectWalletToast";
import UsernameOrAddress from "../../../components/UsernameOrAddress";
import MainButton from "../../../components/MainButton";

const GameSummary = () => {
  const { gameId } = useParams();

  const { account } = useAccount();
  const { client } = useDojoSDK();

  const [greenWon, setGreenWon] = useState(false);
  const [yellowWon, setYellowWon] = useState(false);
  const [isTie, setIsTie] = useState(false);
  const [starting, setStarting] = useState(false);
  const [yellowCount, setYellowCount] = useState(0);
  const [greenCount, setGreenCount] = useState(0);
  const [showMobileResponsiveWarning, setShowMobileResponsiveWarning] =
    useState(false);

  // Get game state
  const [queryGameData, { data: gameData }] = useLazyQuery(QUERY_SINGLE_GAME, {
    variables: { gameId },
  });

  const [queryPlayersInGreenHouse, { data: playersInGreenHouseData }] =
    useLazyQuery(QUERY_PLAYERS_IN_SPECIFIC_HOUSE_IN_GAME, {
      variables: { gameId, color: HEX_GAME_HOUSE.GREEN },
    });

  const [queryPlayersInYellowHouse, { data: playersInYellowHouseData }] =
    useLazyQuery(QUERY_PLAYERS_IN_SPECIFIC_HOUSE_IN_GAME, {
      variables: { gameId, color: HEX_GAME_HOUSE.YELLOW },
    });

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

  const [queryTilesOfGame, { data: tilesOfGameData }] = useLazyQuery(
    QUERY_TILES_OF_GAME,
    {
      variables: { gameId },
    }
  );

  const [queryTilesClaimedInGame, { data: tilesClaimedInGame }] = useLazyQuery(
    QUERY_TOTAL_TILES_CLAIMED_IN_GAME,
    {
      variables: { gameId },
    }
  );

  const { data } = useSubscription(EVENT_MESSAGE_UPDATED_SUBSCRIPTION);
  const eventEmitted = getEmittedEventModel(data);
  const emittedEventKeys = getEmittedEventKeys(data);

  const game: Game = gameData?.octaFlipGameModels?.edges[0]?.node;
  const gameStatus = hexToAscii(game?.status.toString() ?? "0x");
  const gameStartTime = parseInt(game?.starts_at.toString());
  const gameDuration = parseInt(game?.duration.toString());

  const greenTilesCount = greenTilesCountData?.octaFlipTileModels?.totalCount;
  const yellowTilesCount = yellowTilesCountData?.octaFlipTileModels?.totalCount;

  const playersInGreenHouse: Array<any> =
    playersInGreenHouseData?.octaFlipPlayerInGameModels?.edges ?? [];
  const playersInYellowHouse: Array<any> =
    playersInYellowHouseData?.octaFlipPlayerInGameModels?.edges ?? [];

  const tilesClaimed =
    tilesClaimedInGame?.octaFlipTileClaimModels?.totalCount ?? 0;

  async function startGame() {
    if (!account) {
      toast.custom((id) => <ConnectWalletToast id={id} />);
      return;
    }

    if (!gameId) {
      toast.error("Invalid or empty game Id");
      return;
    }

    if (parseInt(game?.number_of_players.toString()) < 2) {
      toast.error("Need atleast two players to start");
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
        toast.error("Failed to start game");
        throw new Error("Failed to start game");
      }
    } catch (e: any) {
      toast.error(parseError(e));
    } finally {
      setStarting(false);
    }
  }

  async function getGameWinner() {
    const tilesData = await queryTilesOfGame();
    const tiles = tilesData?.data?.octaFlipTileModels?.edges ?? [];

    let yellowClaimed = 0;
    let greenClaimed = 0;

    Promise.all([
      tiles.map((tileData) => {
        const tileColor = tileData?.node?.color;
        if (tileColor == HEX_GAME_HOUSE.YELLOW) {
          yellowClaimed++;
        }

        if (tileColor == HEX_GAME_HOUSE.GREEN) {
          greenClaimed++;
        }

        setGreenCount(greenClaimed);
        setYellowCount(yellowClaimed);

        setGreenWon(greenClaimed > yellowClaimed);
        setYellowWon(yellowClaimed > greenClaimed);
        setIsTie(greenClaimed == yellowClaimed);
      }),
    ]);
  }

  useEffect(() => {
    if (gameId) {
      getGameWinner();
      queryGameData();
      queryGreenTilesCount();
      queryYellowTilesCount();
      queryPlayersInGreenHouse();
      queryPlayersInYellowHouse();
      queryTilesClaimedInGame();
    }
  }, [gameId]);

  useEffect(() => {
    if (
      eventEmitted == getModelFromModelMapping(ModelsMapping.PlayerJoined) &&
      emittedEventKeys[0] == gameId
    ) {
      queryGameData();
      queryPlayersInGreenHouse();
      queryPlayersInYellowHouse();
    }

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
    }

    if (
      eventEmitted == getModelFromModelMapping(ModelsMapping.GameEnded) &&
      emittedEventKeys[0] == gameId
    ) {
      getGameWinner();
      queryGameData();
    }
  }, [eventEmitted, emittedEventKeys]);

  useEffect(() => {
    const trackScreenSize = () => {
      setShowMobileResponsiveWarning(window.innerWidth < 699);
    };

    trackScreenSize();

    window.addEventListener("resize", trackScreenSize);

    return () => {
      window.removeEventListener("resize", trackScreenSize);
    };
  }, []);

  const tilesPerSeconds = Math.floor(
    parseInt(game?.number_of_tiles_claimed.toString()) /
      parseInt(game?.duration.toString())
  );

  return (
    <AnimatingBackgroundLayout>
      <div className="font-major w-full px-2 mb-5">
        <div className=" text-4xl text-white w-full text-center">
          {gameStatus == GAME_STATUS.WAITING && (
            <div>Waiting for players to join...</div>
          )}
          {gameStatus == GAME_STATUS.ONGOING && (
            <div className="text-7xl">
              <CountdownTimer
                duration={gameDuration}
                startTime={gameStartTime}
              />
            </div>
          )}
          {gameStatus == GAME_STATUS.ENDED && (
            <div>Game {gameId} has ended!</div>
          )}
        </div>

        {gameStatus == GAME_STATUS.ONGOING && (
          <>
            <div className="text-white w-full text-center text-xl underline mt-5">
              Current Scores
            </div>
            <div className="text-white text-9xl flex w-full justify-around mt-5 lg:mt-10">
              <div className="text-green-500">{greenTilesCount ?? 0}</div>
              <div className="text-amber-300">{yellowTilesCount ?? 0}</div>
            </div>
          </>
        )}

        {gameStatus == GAME_STATUS.WAITING && (
          <div className="w-full flex justify-center items-center">
            <div className="text-white flex w-full max-w-[1200px] justify-around items-center gap-5 mt-5">
              <div className="border border-green-500 w-full p-2 text-green-500 justify-center md:justify-end gap-3 text-xl lg:text-4xl flex flex-wrap">
                {playersInGreenHouse.map((playerNode) => (
                  <UsernameOrAddress
                    address={playerNode?.node?.player_address ?? null}
                    color="green-500"
                  />
                ))}
              </div>
              <div>VS</div>
              <div className="border border-amber-300 w-full p-2 text-amber-300 justify-center md:justify-start gap-3 text-xl lg:text-4xl flex flex-wrap">
                {playersInYellowHouse.map((playerNode) => (
                  <UsernameOrAddress
                    address={playerNode?.node?.player_address ?? null}
                    color="amber-300"
                  />
                ))}
              </div>
            </div>
          </div>
        )}

        {game?.pilot &&
          game?.pilot == account?.address &&
          gameStatus == GAME_STATUS.WAITING && (
            <div className="flex w-full items-center justify-center mt-15">
              <MainButton
                disabled={starting}
                text={starting ? "STARTING..." : "START"}
                onClick={async () => await startGame()}
              />
            </div>
          )}

        {/* Game Stats */}
        {gameStatus == GAME_STATUS.ENDED && (
          <>
            <div className="w-full text-center text-white">
              <div className="flex flex-wrap gap-6 justify-center items-center">
                <div className="w-[150px] h-[150px] border  text-amber-300 border-amber-300 p-2 flex flex-col justify-between items-center ">
                  <p className="text-md">Amber Empire's score</p>
                  <p className="text-5xl">{yellowTilesCount}</p>
                </div>
                <div className="w-[150px] h-[150px] border text-green-500 border-green-500 p-2 flex flex-col justify-between items-center ">
                  <p className="text-md">Green Empire's score</p>
                  <p className="text-5xl ">{greenTilesCount}</p>
                </div>
                <div className="w-[150px] h-[150px] border text-amber-300 border-amber-300 p-2 flex flex-col justify-between items-center ">
                  <p className="text-md">Number of players</p>
                  <p className="text-5xl">{playersInGreenHouse?.length ?? 0}</p>
                </div>
                <div className="w-[150px] h-[150px] border text-green-500 border-green-500 p-2 flex flex-col justify-between items-center ">
                  <p className="text-md">Number of players</p>
                  <p className="text-5xl">
                    {playersInYellowHouse?.length ?? 0}
                  </p>
                </div>
              </div>
            </div>

            <div className="w-full text-center text-white pt-[70px] mb-10">
              <p className="text-5xl underline mb-5">WINNER</p>
              {yellowWon && (
                <div className="text-amber-500 text-4xl animate-bounce">
                  AMBER EMPIRE
                </div>
              )}
              {greenWon && (
                <div className="text-lime-500 text-5xl animate-bounce">
                  GREEN EMPIRE
                </div>
              )}
              {isTie && <div className="text-5xl">TIE</div>}
            </div>

            <div className="text-white w-full flex flex-col gap-2 justify-center items-center">
              <p className="text-3xl underline mb-5">GAME STATS</p>
              <div className="mb-3 text-center">
                <p>Game duration: </p>
                <p className="text-2xl text-amber-400">
                  {formatTime(parseInt(game.duration.toString()))} minutes
                </p>
              </div>
              <div className="mb-3 text-center">
                <p>Total tiles claimed: </p>
                <p className="text-2xl text-amber-400">
                  {parseInt(game.number_of_tiles_claimed.toString())} tiles
                </p>
              </div>
              <div className="mb-3 text-center">
                <p>Average tiles claimed per second: </p>
                <p className="text-2xl text-amber-400">
                  {tilesPerSeconds < 1 ? "< 1" : tilesPerSeconds} tiles
                </p>
              </div>
              <div className="mb-3 text-center">
                <p>Game events: </p>
                <p className="text-2xl text-amber-400">_ events</p>
              </div>
            </div>

            <div className="mb-10"></div>
          </>
        )}
      </div>
    </AnimatingBackgroundLayout>
  );
};

export default GameSummary;
