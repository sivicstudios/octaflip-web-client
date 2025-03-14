import { useLazyQuery, useSubscription } from "@apollo/client";
import { getEvents, hexToAscii, shortenHex } from "@dojoengine/utils";
import { useDojoSDK } from "@dojoengine/sdk/react";
import { useAccount, useExplorer } from "@starknet-react/core";
import React, { useEffect, useState } from "react";
import { useParams } from "react-router";
import { toast } from "react-toastify";
import Button from "../components/Button";
import { CountdownTimer } from "../components/Countdown";
import Header from "../components/Header";
import Tooltip from "../components/Tooltip";
import { ModelsMapping } from "../dojo/typescript/models.gen";
import { GAME_STATUS, HEX_GAME_HOUSE } from "../utils/constants";
import {
  extractErrorMessageFromJSONRPCError,
  getEmittedEventKeys,
  getEmittedEventModel,
  getModelFromModelMapping,
} from "../utils/helpers";
import {
  QUERY_PLAYERS_IN_SPECIFIC_HOUSE_IN_COMPETITIVE_GAME,
  QUERY_SINGLE_COMPETITIVE_GAME,
  QUERY_TILES_BY_COLOR,
  QUERY_TILES_OF_COMPETITIVE_GAME,
} from "../utils/queries";
import { EVENT_MESSAGE_UPDATED_SUBSCRIPTION } from "../utils/subscriptions";
import JazzIcon, { jsNumberForAddress } from "react-jazzicon";
import UsernameOrAddress from "../components/UsernameOrAddress";
import MobileResponsiveWarning from "../components/MobileResponsiveWarning";
import Footer from "../components/Footer";

const Game = () => {
  const { gameId } = useParams();

  const { account } = useAccount();
  const { client } = useDojoSDK();
  const explorer = useExplorer();

  const [greenWon, setGreenWon] = useState(false);
  const [yellowWon, setYellowWon] = useState(false);
  const [isTie, setIsTie] = useState(false);
  const [starting, setStarting] = useState(false);
  const [yellowCount, setYellowCount] = useState(0);
  const [greenCount, setGreenCount] = useState(0);
  const [showMobileResponsiveWarning, setShowMobileResponsiveWarning] =
    useState(false);

  // Get game state
  const [queryGameData, { data: gameData }] = useLazyQuery(
    QUERY_SINGLE_COMPETITIVE_GAME,
    {
      variables: { gameId },
    }
  );

  const [queryPlayersInGreenHouse, { data: playersInGreenHouseData }] =
    useLazyQuery(QUERY_PLAYERS_IN_SPECIFIC_HOUSE_IN_COMPETITIVE_GAME, {
      variables: { gameId, color: HEX_GAME_HOUSE.GREEN },
    });

  const [queryPlayersInYellowHouse, { data: playersInYellowHouseData }] =
    useLazyQuery(QUERY_PLAYERS_IN_SPECIFIC_HOUSE_IN_COMPETITIVE_GAME, {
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

  const [queryTilesOfCompetitiveGame, { data: tilesOfCompetitiveGameData }] =
    useLazyQuery(QUERY_TILES_OF_COMPETITIVE_GAME, {
      variables: { gameId },
    });

  const { data } = useSubscription(EVENT_MESSAGE_UPDATED_SUBSCRIPTION);
  const eventEmitted = getEmittedEventModel(data);
  const emittedEventKeys = getEmittedEventKeys(data);

  const game = gameData?.octaFlipCompetitiveGameModels?.edges[0]?.node;
  const gameStatus = hexToAscii(game?.status ?? "0x");
  const gameStartTime = parseInt(game?.starts_at ?? 0);
  const gameDuration = parseInt(game?.duration ?? 0);

  const greenTilesCount =
    greenTilesCountData?.octaFlipTileCompetitiveModels?.totalCount;
  const yellowTilesCount =
    yellowTilesCountData?.octaFlipTileCompetitiveModels?.totalCount;

  const playersInGreenHouse =
    playersInGreenHouseData?.octaFlipPlayerInCompetitiveGameModels?.edges ?? [];
  const playersInYellowHouse =
    playersInYellowHouseData?.octaFlipPlayerInCompetitiveGameModels?.edges ??
    [];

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

  async function getGameWinner() {
    const tilesData = await queryTilesOfCompetitiveGame();
    const tiles = tilesData?.data?.octaFlipTileCompetitiveModels?.edges ?? [];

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
    }
  }, [gameId]);

  useEffect(() => {
    if (
      eventEmitted ==
        getModelFromModelMapping(ModelsMapping.CompetitivePlayerJoined) &&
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
      eventEmitted ==
        getModelFromModelMapping(ModelsMapping.CompetitiveGameEnded) &&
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

  return (
    <div className="w-full min-h-screen bg-stone-900">
      <Header />

      {showMobileResponsiveWarning ? (
        <MobileResponsiveWarning />
      ) : (
        <>
          <div className="font-black text-4xl text-white w-full text-center mt-5">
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
            {gameStatus == GAME_STATUS.ENDED && <div>Game has ended!</div>}
          </div>
          <div className="h-full w-full px-10 mt-10 text-white">
            <div className="flex w-full gap-10 items-start">
              <div className="rounded bg-lime-950 w-[50%] p-3 relative">
                {gameStatus == GAME_STATUS.ONGOING && (
                  <div className="absolute text-lime-500 cursor-not-allowed inset-0 bg-stone-900/80 z-[9999] font-black text-[200px] flex justify-center items-end">
                    {greenTilesCount ?? 0}
                  </div>
                )}

                {playersInGreenHouse.length > 0 ? (
                  <div className="flex gap-6 items-center flex-row-reverse justify-center flex-wrap">
                    {playersInGreenHouse.map((player) => (
                      <div className="flex flex-col justify-center items-center">
                        <Tooltip text={player?.node?.player_address}>
                          <div className="relative inline-flex items-center justify-center w-40 h-40 overflow-hidden bg-gray-100 rounded-full dark:bg-gray-600">
                            <JazzIcon
                              diameter={160}
                              seed={jsNumberForAddress(
                                player?.node?.player_address ?? 0
                              )}
                            />
                          </div>
                        </Tooltip>
                        <a
                          href={explorer.contract(player?.node?.player_address)}
                          target="blank"
                          rel="noreferrer"
                        >
                          <div className="font-black">
                            <UsernameOrAddress
                              address={player?.node?.player_address ?? null}
                            />
                          </div>
                        </a>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div>No players have joined</div>
                )}
              </div>

              <div className="font-black text-white text-5xl mt-20">VS</div>

              <div className="rounded bg-yellow-800 w-[50%] p-3 relative">
                {gameStatus == GAME_STATUS.ONGOING && (
                  <div className="absolute text-amber-500 cursor-not-allowed inset-0 bg-stone-900/80 z-[9999] font-black text-[200px] flex justify-center items-end">
                    {yellowTilesCount ?? 0}
                  </div>
                )}

                {playersInYellowHouse.length > 0 ? (
                  <div className="flex gap-6 items-center flex-row flex-wrap justify-center">
                    {playersInYellowHouse.map((player) => (
                      <div className="flex flex-col justify-center items-center">
                        <Tooltip text={player?.node?.player_address}>
                          <div className="relative inline-flex items-center justify-center w-40 h-40 overflow-hidden bg-gray-100 rounded-full dark:bg-gray-600">
                            <JazzIcon
                              diameter={160}
                              seed={jsNumberForAddress(
                                player?.node?.player_address ?? "0x"
                              )}
                            />
                          </div>
                        </Tooltip>
                        <a
                          href={explorer.contract(player?.node?.player_address)}
                          target="blank"
                          rel="noreferrer"
                        >
                          <div className="font-black">
                            <UsernameOrAddress
                              address={player?.node?.player_address ?? null}
                            />
                          </div>
                        </a>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div>No players have joined</div>
                )}
              </div>
            </div>
            {game?.pilot &&
              game?.pilot == account?.address &&
              gameStatus == GAME_STATUS.WAITING && (
                <div className="flex w-full items-center justify-center mt-15">
                  <Button
                    disabled={starting}
                    text={starting ? "STARTING..." : "START"}
                    onClick={async () => await startGame()}
                  />
                </div>
              )}
          </div>
          {/* Game Stats */}
          {gameStatus == GAME_STATUS.ENDED && (
            <div className="w-full text-center text-white pt-[100px] font-black">
              <p className="text-5xl underline">GAME STATS</p>
              <div className="flex justify-between px-[150px] pt-10">
                <div className="w-[350px]">
                  <p className="text-2xl">Number of players in this team</p>
                  <p className="text-6xl text-lime-500">
                    {playersInGreenHouse?.length ?? 0}
                  </p>
                </div>
                <div className="w-[350px]">
                  <p className="text-2xl">Number of players in this team</p>
                  <p className="text-6xl text-amber-500">
                    {playersInYellowHouse?.length ?? 0}
                  </p>
                </div>
              </div>
              <div className="flex justify-between px-[150px] pt-10">
                <div className="w-[350px]">
                  <p className="text-2xl">Total score</p>
                  <p className="text-6xl text-lime-500">{greenTilesCount}</p>
                </div>
                <div className="w-[350px]">
                  <p className="text-2xl">Total score</p>
                  <p className="text-6xl text-amber-500">{yellowTilesCount}</p>
                </div>
              </div>
            </div>
          )}
          {gameStatus == GAME_STATUS.ENDED && (
            <div className="w-full text-center text-white pt-[100px] font-black pb-20">
              <p className="text-7xl underline mb-10">WINNER</p>
              {yellowWon && (
                <div className="text-amber-500 text-5xl">TEAM YELLOW</div>
              )}
              {greenWon && (
                <div className="text-lime-500 text-5xl">TEAM GREEN</div>
              )}
              {isTie && <div className="text-5xl">TIE</div>}
            </div>
          )}
        </>
      )}

      <div className="h-[50px] bg-stone-900"></div>
      <Footer />
    </div>
  );
};

export default Game;
