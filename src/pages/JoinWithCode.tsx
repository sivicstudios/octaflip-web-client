import { useLazyQuery } from "@apollo/client";
import { useDojoSDK } from "@dojoengine/sdk/react";
import { getEvents } from "@dojoengine/utils";
import { useAccount } from "@starknet-react/core";
import { useState } from "react";
import { useNavigate, useParams } from "react-router";
import { toast } from "sonner";
import { DELAY_MILLISECONDS } from "../utils/constants";
import { delay, extractErrorMessageFromJSONRPCError } from "../utils/helpers";
import { QUERY_PLAYER_HAS_JOINED } from "../utils/queries";
import AnimatingBackgroundLayout from "../components/AnimatingBackground";
import MainButton from "../components/MainButton";
import SlidingTextBanner from "../components/SlidingTextBanner";

const JoinWithCode = () => {
  const { gameId } = useParams();

  const [joiningGame, setJoiningGame] = useState(false);
  const { client } = useDojoSDK();
  const { account } = useAccount();

  const navigate = useNavigate();

  const [queryPlayerHasJoined, { data }] = useLazyQuery(
    QUERY_PLAYER_HAS_JOINED,
    {
      variables: { gameId, player_address: account?.address },
    }
  );

  const joinGame = async () => {
    if (!gameId) {
      toast.error("Invalid game id");
      delay(DELAY_MILLISECONDS);
      navigate("/");
      return;
    }

    if (!account) {
      toast.error("Account not connected");
      // delay(DELAY_MILLISECONDS);
      // navigate("/");
      return;
    }

    try {
      setJoiningGame(true);

      // First check if player has already joined game
      const playerHasJoinedQuery = await queryPlayerHasJoined();
      const joined =
        playerHasJoinedQuery?.data?.octaFlipPlayerInCompetitiveGameModels
          ?.edges[0]?.node?.joined;

      // Redirect player to game page if they have already joined
      if (joined) {
        // setHasJoined(true);
        navigate(`/play/${gameId}`, { replace: false });
        return;
      }
      const join = await client.actions.joinCompetitiveGame(account, gameId);

      const transaction_hash = join.transaction_hash;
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

      navigate(`/play/${gameId}`, { replace: false });
    } catch (e: any) {
      const errorMessage = extractErrorMessageFromJSONRPCError(
        JSON.stringify(e)
      );
      toast.error(errorMessage);
    } finally {
      setJoiningGame(false);
    }
  };

  return (
    <AnimatingBackgroundLayout>
      <div
        className="w-full"
        style={{ fontFamily: "'Stalinist One', monospace" }}
      >
        <div className="text-amber-400 w-full text-center mb-35">
          "Invite your squad. Crush the board together."
        </div>
        <div className="w-full h-full justify-center items-start mx-auto flex flex-col space-y-6 relative">
          <div className="w-full mx-auto flex flex-col items-center justify-center space-y-8">
            <input
              type="text"
              className="outline-none cursor-not-allowed w-full max-w-[400px] bg-transparent border-b-2 p-4 uppercase border-stone-600 text-center text-6xl text-stone-300 font-bold tracking-wide hover:bg-stone-800 hover:rounded-t-sm"
              placeholder="Enter Game Code"
              disabled
              value={gameId}
            />
            <MainButton
              text={joiningGame ? "JOINING..." : "JOIN"}
              disabled={joiningGame}
              onClick={async () => await joinGame()}
            />
          </div>
        </div>
      </div>
    </AnimatingBackgroundLayout>
  );
};

export default JoinWithCode;
