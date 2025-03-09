import { useLazyQuery } from "@apollo/client";
import { useDojoSDK } from "@dojoengine/sdk/react";
import { getEvents } from "@dojoengine/utils";
import { useAccount } from "@starknet-react/core";
import { useState } from "react";
import { useNavigate } from "react-router";
import { toast } from "react-toastify";
import Button from "../components/Button";
import Footer from "../components/Footer";
import Header from "../components/Header";
import { delay, extractErrorMessageFromJSONRPCError } from "../utils/helpers";
import { QUERY_PLAYER_HAS_JOINED } from "../utils/queries";

const JoinGame = () => {
  const [gameId, setGameId] = useState("");
  const [joiningGame, setJoiningGame] = useState(false);
  const [hasJoined, setHasJoined] = useState(false);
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
      return;
    }

    if (!account) {
      toast.error("Account not connected");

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
        setHasJoined(true);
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

      setHasJoined(true);
      navigate(`/play/${gameId}`, { replace: false });
    } catch (e: any) {
      const errorMessage = extractErrorMessageFromJSONRPCError(
        JSON.stringify(e)
      );
      toast.error(errorMessage);
    } finally {
      // Give enough time for the JOIN event to be emitted to the client
      await delay(1000);
      setJoiningGame(false);
    }
  };

  return (
    <>
      <Header />
      <div className="bg-stone-900 w-full min-h-screen h-full">
        <div
          className={`w-full h-full min-h-[80vh] justify-center items-center mx-auto flex flex-col space-y-6 relative`}
        >
          <div className="w-full mx-auto flex flex-col items-center justify-center space-y-8">
            <input
              type="text"
              disabled={hasJoined}
              className="outline-none cursor-auto w-full max-w-[400px] bg-transparent border-b-2 p-4 uppercase border-stone-600 text-center text-6xl text-stone-300 font-bold tracking-wide"
              placeholder="Game Code"
              onChange={(e) => setGameId(e.target.value)}
              value={gameId}
            />
            {hasJoined ? (
              <Button
                text="Play"
                onClick={async () => navigate(`/play/${gameId}`)}
              />
            ) : (
              <Button
                text={joiningGame ? "JOINING..." : "JOIN"}
                disabled={joiningGame}
                onClick={async () => await joinGame()}
              />
            )}
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
};

export default JoinGame;
