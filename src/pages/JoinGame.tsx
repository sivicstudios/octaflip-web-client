import { useLazyQuery } from "@apollo/client";
import { useDojoSDK } from "@dojoengine/sdk/react";
import { getEvents } from "@dojoengine/utils";
import { useAccount } from "@starknet-react/core";
import { useState } from "react";
import { useNavigate } from "react-router";
import { toast } from "sonner";
import { delay, parseError } from "../utils/helpers";
import { QUERY_PLAYER_HAS_JOINED } from "../utils/queries";
import AnimatingBackgroundLayout from "../components/AnimatingBackground";
import MainButton from "../components/MainButton";
import { ConnectWalletToast } from "../components/ConnectWalletToast";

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
      toast.custom((id) => <ConnectWalletToast id={id} />);
      return;
    }

    try {
      setJoiningGame(true);
      // First check if player has already joined game
      const playerHasJoinedQuery = await queryPlayerHasJoined();
      const joined =
        playerHasJoinedQuery?.data?.octaFlipPlayerInGameModels?.edges[0]?.node
          ?.joined;

      // Redirect player to game page if they have already joined
      if (joined) {
        setHasJoined(true);
        navigate(`/play/${gameId}`, { replace: false });
        return;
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

      setHasJoined(true);
      navigate(`/play/${gameId}`, { replace: false });
    } catch (e: any) {
      if (parseError(e)) toast.error(parseError(e));
    } finally {
      // Give enough time for the JOIN event to be emitted to the client
      await delay(1000);
      setJoiningGame(false);
    }
  };

  return (
    <AnimatingBackgroundLayout>
      <div className="w-full mt-[10%] font-major px-4">
        <div className="text-amber-400 w-full text-center mb-15">
          "Ready to dominate? Your tiles await!"
        </div>

        <div className="w-full mx-auto flex flex-col items-center justify-center space-y-8">
          <input
            type="text"
            disabled={hasJoined}
            className="outline-none cursor-auto w-full max-w-[500px] bg-transparent border-b-2 p-4 uppercase border-stone-600 text-center lg:text-6xl text-4xl text-stone-300 font-bold tracking-wide"
            placeholder="Game ID"
            onChange={(e) => setGameId(e.target.value)}
            value={gameId}
            onKeyDown={(e: React.KeyboardEvent<HTMLInputElement>) => {
              if (e.key === "Enter") {
                joinGame();
              }
            }}
          />
          {hasJoined ? (
            <MainButton
              text="Play"
              onClick={async () => navigate(`/play/${gameId}`)}
            />
          ) : (
            <MainButton
              text={joiningGame ? "JOINING..." : "JOIN"}
              disabled={joiningGame}
              onClick={async () => await joinGame()}
            />
          )}
        </div>
      </div>
    </AnimatingBackgroundLayout>
  );
};

export default JoinGame;
