import { useDojoSDK } from "@dojoengine/sdk/react";
import { getEvents } from "@dojoengine/utils";
import { useAccount } from "@starknet-react/core";
import { useEffect, useState } from "react";
import { useLazyQuery, useSubscription } from "@apollo/client";
import { toast } from "sonner";
import {
  copyToClipboard,
  delay,
  extractErrorMessageFromJSONRPCError,
  getEmittedEventKeys,
  getEmittedEventModel,
  getModelFromModelMapping,
} from "../utils/helpers";
import { useNavigate } from "react-router";
import {
  DELAY_MILLISECONDS,
  GAME_PLAY_DURATION_IN_SECONDS,
  GRID_SIZE,
} from "../utils/constants";
import { QUERY_SINGLE_COMPETITIVE_GAME } from "../utils/queries";
import { EVENT_MESSAGE_UPDATED_SUBSCRIPTION } from "../utils/subscriptions";
import { ModelsMapping } from "../dojo/typescript/models.gen";
import QRCode from "react-qr-code";
import { CONFIG } from "../config";
import HoverText from "../components/HoverText";
import AnimatingBackgroundLayout from "../components/AnimatingBackground";
import Loading from "../components/Loading";
import MainButton from "../components/MainButton";
import { ConnectWallet } from "../components/ConnectWallet";

const NewGame = () => {
  const [gameId, setGameId] = useState<string>("");
  const [creatingNewGame, setCreatingNewGame] = useState<boolean>(false);
  const [joiningGame, setJoiningGame] = useState(false);
  const { client } = useDojoSDK();
  const { account } = useAccount();

  const navigate = useNavigate();

  const { data } = useSubscription(EVENT_MESSAGE_UPDATED_SUBSCRIPTION);

  // Get game state
  const [queryGameData, { data: gameData }] = useLazyQuery(
    QUERY_SINGLE_COMPETITIVE_GAME,
    {
      variables: { gameId },
    }
  );

  if (
    getEmittedEventModel(data) ==
    getModelFromModelMapping(ModelsMapping.PlayerJoined)
  ) {
    const joinedAddress = getEmittedEventKeys(data)[2];
    if (joinedAddress != account?.address) {
      navigate(`/play/${gameId}`);
    }
  }

  // Create and join game
  const createNewGame = async () => {
    if (!account) {
      toast.error(
        "Account not connected. Please connect your account before creating game"
      );
      delay(DELAY_MILLISECONDS);
      navigate("/");
      return;
    }

    try {
      setCreatingNewGame(true);

      const { transaction_hash } = await client.actions.createCompetitiveGame(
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
        toast.error("Failed to create new game");
        throw new Error("Failed to create new game");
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
      toast.error(e);
      console.error(e);
    } finally {
      setCreatingNewGame(false);
    }
  };

  const joinGame = async (gameId: string) => {
    if (!account) {
      toast.error("Account not connected");
      return;
    }

    if (!gameId) {
      toast.error("Invalid game Id");
      delay(DELAY_MILLISECONDS);
      navigate("/");
      return;
    }

    try {
      setJoiningGame(true);
      const game = await queryGameData({ variables: { gameId } });

      /// TODO: Call the "get_game_data()" function from the contract and check 
      // if game has been created instead of checking with Torii. 
      // Sometimes torii delays before indexing game data
      const gameCount =
        game.data?.octaFlipCompetitiveGameModels?.edges?.length ?? 0;

      if (gameCount < 1) {
        navigate("/");
      }

      const join = await client.actions.joinCompetitiveGame(account, gameId);

      const transaction_hash = join.transaction_hash;

      if (!transaction_hash) {
        toast.error("Failed to join");
        navigate("/join");
      }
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
    } finally {
      setJoiningGame(false);
    }
  };

  useEffect(() => {
    const createAndJoinGame = async () => {
      await createNewGame().then(async (gameId) => await joinGame(gameId));
    };

    if (account) {
      createAndJoinGame();
    }
  }, [account]);

  return (
    <AnimatingBackgroundLayout>
      <div
        className="w-full"
        style={{ fontFamily: "'Stalinist One', monospace" }}
      >
        {creatingNewGame ? (
          <Loading />
        ) : (
          <div className="w-full justify-center items-center mx-auto mb-10 flex flex-col space-y-6 relative">
            {!account && (
              <HoverText text={"Account not connected"}>
                {/* <div className="absolute text-white text-2xl cursor-not-allowed inset-0 bg-stone-900/80 z-[100]"></div> */}
                <div className="absolute flex justify-center items-center text-white text-2xl cursor-not-allowed inset-0 bg-stone-900/80 z-[100]">
                  {/* <MainButton text="Connect account now" onClick={() => navigate(0)} className="text-white"/> */}
                  <ConnectWallet/>
                </div>
              </HoverText>
            )}

            {!gameId && account && (
              <HoverText text={"Game has not been created!"}>
                <div className="absolute flex justify-center items-center text-white text-2xl cursor-not-allowed inset-0 bg-stone-900/80 z-[100]">
                  <MainButton text="Create game now" onClick={() => navigate(0)} className="text-white"/>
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
              <span
                className={`text-md py-2 px-4 text-center animate-pulse font-black text-amber-400 `}
              >
                Waiting for opponent...
              </span>
            </div>

            <MainButton
              text="Play"
              disabled={gameId.length == 0}
              onClick={async () => navigate(`/play/${gameId}`)}
            />
          </div>
        )}
      </div>
    </AnimatingBackgroundLayout>
  );
};

export default NewGame;
