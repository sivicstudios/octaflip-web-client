import { useDojoSDK } from "@dojoengine/sdk/react";
import { getEvents } from "@dojoengine/utils";
import { useAccount } from "@starknet-react/core";
import { useEffect, useRef, useState } from "react";
import { toast } from "sonner";
import {
  copyToClipboard,
  delay,
  getEmittedEventKeys,
  getEmittedEventModel,
  getModelFromModelMapping,
  parseError,
} from "../utils/helpers";
import { useNavigate } from "react-router";
import {
  DELAY_MILLISECONDS,
  GAME_PLAY_DURATION_IN_SECONDS,
  GRID_SIZE,
  HEX_GAME_HOUSE,
} from "../utils/constants";
import { Game, ModelsMapping } from "../dojo/typescript/models.gen";
import QRCode from "react-qr-code";
import { CONFIG } from "../config";
import HoverText from "../components/HoverText";
import AnimatingBackgroundLayout from "../components/AnimatingBackground";
import Loading from "../components/Loading";
import MainButton from "../components/MainButton";
// import { ConnectWallet } from "../components/ConnectWallet";
import { ConnectWalletToast } from "../components/ConnectWalletToast";
import { QUERY_PLAYERS_IN_SPECIFIC_HOUSE_IN_GAME } from "../utils/queries";
import { useLazyQuery, useSubscription } from "@apollo/client";
import { EVENT_MESSAGE_UPDATED_SUBSCRIPTION } from "../utils/subscriptions";
import { useGlobalStore } from "../store/globalStore";

const NewGame = () => {
  const [gameId, setGameId] = useState<string>("");
  const [creatingNewGame, setCreatingNewGame] = useState<boolean>(false);
  const [joiningGame, setJoiningGame] = useState(false);

  const { client } = useDojoSDK();
  const { account } = useAccount();
  
  const navigate = useNavigate();
  const playButtonRef = useRef<HTMLButtonElement>(null);

  const [queryPlayersInGreenHouse, playersInGreenHouse] = useLazyQuery(
    QUERY_PLAYERS_IN_SPECIFIC_HOUSE_IN_GAME,
    {
      variables: { gameId, color: HEX_GAME_HOUSE.GREEN },
    }
  );

  const [queryPlayersInYellowHouse, playersInYellowHouse] = useLazyQuery(
    QUERY_PLAYERS_IN_SPECIFIC_HOUSE_IN_GAME,
    {
      variables: { gameId, color: HEX_GAME_HOUSE.YELLOW },
    }
  );

  const totalPlayersCount =
    playersInGreenHouse?.data?.octaFlipPlayerInGameModels?.edges?.length +
    playersInYellowHouse?.data?.octaFlipPlayerInGameModels?.edges?.length;

  const { data } = useSubscription(EVENT_MESSAGE_UPDATED_SUBSCRIPTION);
  const eventEmitted = getEmittedEventModel(data);
  const emittedEventKeys = getEmittedEventKeys(data);

  // Create and join game
  const createNewGame = async () => {
    if (!account) {
      toast.error(
        "You are not logged in. Please login to your account before creating game"
      );
      return;
    }

    try {
      setCreatingNewGame(true);

      const { transaction_hash } = await client.GameActions.createGame(
        account,
        GRID_SIZE,
        GAME_PLAY_DURATION_IN_SECONDS
      );

      getEvents(
        await account.waitForTransaction(transaction_hash, {
          retryInterval: 100,
        })
      );

      const tx: any = await account.getTransactionReceipt(transaction_hash);

      if (!tx.isSuccess()) {
        throw tx;
      }

      const gameId = tx.events[0].data[3];

      if (!gameId) {
        toast.error("Failed to create new game");
        // Delay for 3.5 seconds
        await delay(DELAY_MILLISECONDS);
        navigate("/");
      }

      setGameId(gameId);

      return gameId;
    } catch (e: any) {
      if (parseError(e)) toast.error(parseError(e));
    } finally {
      setCreatingNewGame(false);
    }
  };

  const joinGame = async (gameId: string) => {
    if (!account) {
      toast.custom((id) => <ConnectWalletToast id={id} />);
      return;
    }

    if (!gameId) {
      toast.error("Invalid game Id");
      return;
    }

    try {
      setJoiningGame(true);

      const gameData: Game = await client.GameActions.getGameData(gameId);

      // `gamePilot` will be 0 if game has not been created
      const gamePilot = parseInt(gameData.pilot.toString());

      if (gamePilot === 0) {
        navigate("/");
      }

      const join = await client.GameActions.joinGame(account, gameId);

      const transaction_hash = join?.transaction_hash;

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
      setJoiningGame(false);
    }
  };

  useEffect(() => {
    if (
      eventEmitted == getModelFromModelMapping(ModelsMapping.PlayerJoined) &&
      emittedEventKeys[0] == gameId
    ) {
      queryPlayersInGreenHouse();
      queryPlayersInYellowHouse();
    }
  }, [eventEmitted, emittedEventKeys]);

  useEffect(() => {
    const createAndJoinGame = async () => {
      await createNewGame().then(async (gameId) => {
        if (gameId) await joinGame(gameId);
      });
    };

    if (account) {
      createAndJoinGame();
    }
  }, [account]);

  useEffect(() => {
    playButtonRef.current?.focus();
  }, []);

  return (
    <>
      {creatingNewGame ? (
        <Loading text="Creating new game..." />
      ) : (
        <AnimatingBackgroundLayout>
          <div className="font-major w-full justify-center items-center mx-auto mb-10 flex flex-col space-y-6 relative">
            {!account && (
              <HoverText text={"You are not logged in"}>
                <div className="absolute flex justify-center items-center text-white text-2xl cursor-not-allowed inset-0 bg-stone-900/80 z-[100]">
                  {/* <ConnectWallet /> */}
                </div>
              </HoverText>
            )}

            {!gameId && account && (
              <HoverText text={"Game has not been created!"}>
                <div className="absolute flex justify-center items-center text-white text-2xl cursor-not-allowed inset-0 bg-stone-900/80 z-[100]">
                  <MainButton
                    text="Create game now"
                    onClick={() => navigate(0)}
                    className="text-white"
                  />
                </div>
              </HoverText>
            )}

            <div className="text-amber-400 w-full text-center">
              "Invite your squad. Crush the board together."
            </div>
            <div className="w-full mx-auto flex flex-col items-center justify-center space-y-8">
              <span className="text-md px-4 animate-bounce text-center font-black text-white">
                Share...
              </span>
              <QRCode
                value={`${CONFIG.APP_URL}/#/join/${gameId}`}
                className="cursor-pointer"
                size={256}
                onClick={async () => {
                  const url = `${CONFIG.APP_URL}/#/join/${gameId}`;
                  await copyToClipboard(url);
                }}
              />
              <input
                type="text"
                readOnly
                className="outline-none cursor-pointer w-full max-w-[400px] bg-transparent border-b-2 p-4 uppercase border-stone-600 text-center text-4xl text-stone-300 font-bold tracking-wide hover:bg-stone-800 hover:rounded-t-sm"
                placeholder="1234"
                value={gameId}
                onClick={async () => await copyToClipboard(gameId)}
              />
              {totalPlayersCount > 1 ? (
                <span
                  className={`text-md py-2 px-4 text-center animate-pulse font-black text-amber-400 `}
                >
                  {totalPlayersCount - 1} player just joined the game...
                </span>
              ) : (
                <span
                  className={`text-md py-2 px-4 text-center animate-pulse font-black text-amber-400 `}
                >
                  Share game code and ask opponent to join...
                </span>
              )}
            </div>

            <MainButton
              text="Play"
              disabled={gameId.length == 0}
              onClick={async () => navigate(`/play/${gameId}`)}
              ref={playButtonRef}
            />
          </div>
        </AnimatingBackgroundLayout>
      )}
    </>
  );
};

export default NewGame;
