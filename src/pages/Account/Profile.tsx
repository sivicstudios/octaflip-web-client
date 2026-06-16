import { useEffect, useState } from "react";
import { useAccount, useConnect, useDisconnect } from "@starknet-react/core";
import { useDojoSDK } from "@dojoengine/sdk/react";
import { shortString } from "starknet";
import { useLazyQuery, useQuery } from "@apollo/client";
import {
  QUERY_ALL_PLAYERS,
  QUERY_GAMES_PLAYED_BY_PLAYER,
  QUERY_MANY_GAMES,
  QUERY_SINGLE_PLAYER,
  QUERY_TOTAL_GAMES_PLAYED_BY_PLAYER,
  QUERY_TOTAL_TILES_CLAIMED_BY_PLAYER,
} from "../../utils/queries";
import { Game, PlayerInGame } from "../../dojo/typescript/models.gen";
import {
  copyToClipboard,
  rankPlayersByScore,
  truncateAddress,
} from "../../utils/helpers";
import GameListCard from "../../components/Account/GameListCard";
import { hexToAscii } from "@dojoengine/utils";
import HoverText from "../../components/HoverText";
// import { ConnectWallet } from "../../components/ConnectWallet";
import ControllerConnector from "@cartridge/connector/controller";

const Profile = () => {
  const [username, setUsername] = useState(null);
  const [player, setPlayer] = useState<any>();

  const { address } = useAccount();
  const { client } = useDojoSDK();
  const { disconnect } = useDisconnect();
  const { account } = useAccount();

  const { connectAsync, connectors } = useConnect();
  const controller = connectors[0] as ControllerConnector;

  const getUsername = async () => {
    try {
      if (!address) return;

      const username = await client.GameActions.getUsernameFromAddress(address);
      setUsername(shortString.decodeShortString(username.toString()));
    } catch (error) {}
  };

  let totalGamesWon = 0;
  let totalGamesLost = 0;

  const [
    queryTotalGamesPlayedByPlayer,
    { data: totalGamesPlayedByPlayerData },
  ] = useLazyQuery(QUERY_TOTAL_GAMES_PLAYED_BY_PLAYER, {
    variables: { player_address: address },
  });

  const [
    queryTotalTilesClaimedByPlayer,
    { data: totalTilesClaimedByPlayerData },
  ] = useLazyQuery(QUERY_TOTAL_TILES_CLAIMED_BY_PLAYER, {
    variables: { player_address: address },
  });

  const { data: gamesPlayedByPlayerData } = useQuery(
    QUERY_GAMES_PLAYED_BY_PLAYER,
    {
      variables: { player_address: address },
    }
  );

  const [querySingleGame, { data: singleGameData, loading }] =
    useLazyQuery(QUERY_MANY_GAMES);

  const totalGamesPlayed =
    totalGamesPlayedByPlayerData?.octaFlipPlayerInGameModels?.totalCount ?? 0;
  const totalTilesClaimed =
    totalTilesClaimedByPlayerData?.octaFlipTileClaimModels?.totalCount ?? 0;
  const gamesPlayed: Array<{
    node: PlayerInGame;
  }> = gamesPlayedByPlayerData?.octaFlipPlayerInGameModels?.edges ?? [];

  const gamesPlayedIds =
    gamesPlayed.map((gamePlayed) => gamePlayed.node.game_id) ?? null;

  gamesPlayed.map(async (gamePlayed) => {
    const game: Game = singleGameData?.octaFlipGameModels?.edges[0]?.node;

    if (game?.winner == gamePlayed.node.color) totalGamesWon += 1;
    if (game?.winner != "0x0" && game?.winner != gamePlayed.node.color)
      totalGamesLost += 1;
  });

  const [querySinglePlayerData, {}] = useLazyQuery(QUERY_SINGLE_PLAYER);

  useEffect(() => {
    const loadPageData = async () => {
      const singlePlayerData = await querySinglePlayerData({
        variables: { player_address: address },
      });
      const singlePlayerNode =
        singlePlayerData?.data?.octaFlipPlayerModels?.edges[0]?.node;

      let player = {
        username: hexToAscii(singlePlayerNode?.username),
        number_of_games_won: parseInt(singlePlayerNode?.number_of_games_won),
        number_of_tiles_claimed: parseInt(
          singlePlayerNode?.number_of_tiles_claimed
        ),
        birthed_at: parseInt(singlePlayerNode?.birthed_at),
        number_of_games_played: parseInt(
          singlePlayerNode?.number_of_games_played
        ),
      };

      setPlayer(player);
    };

    loadPageData();
  }, [address]);

  useEffect(() => {
    if (address) {
      getUsername();
      queryTotalGamesPlayedByPlayer();
      queryTotalTilesClaimedByPlayer();
    }
  }, [address]);

  useEffect(() => {
    if (gamesPlayedByPlayerData)
      querySingleGame({ variables: { gameIds: gamesPlayedIds } });
  }, [gamesPlayedByPlayerData]);

  const [playerOnLeaderboard, setPlayerOnLeaderboard] = useState<any>();
  const [isLoading, setIsLoading] = useState(true);

  const [queryAllPlayersData, {}] = useLazyQuery(QUERY_ALL_PLAYERS);

  useEffect(() => {
    if (!username) return;

    const loadPageData = async () => {
      setIsLoading(true);
      const allPlayersData = await queryAllPlayersData();
      const allPlayersEdges: Array<any> =
        allPlayersData?.data?.octaFlipPlayerModels?.edges;

      let players = [];

      allPlayersEdges.map((playerEdge) => {
        players.push({
          username: hexToAscii(playerEdge?.node?.username),
          number_of_games_won: parseInt(playerEdge?.node?.number_of_games_won),
          number_of_tiles_claimed: parseInt(
            playerEdge?.node?.number_of_tiles_claimed
          ),
          birthed_at: parseInt(playerEdge?.node?.birthed_at),
        });
      });

      const playerPositon = rankPlayersByScore(players).findIndex(
        (p) => p.username === username
      );
      setPlayerOnLeaderboard(playerPositon + 1);
      setIsLoading(false);
    };

    loadPageData();
  }, [username]);

  return (
    <div className="font-major flex mb-12 justify-center items-center p-2 min-h-screen">
      {!account && (
        <HoverText text={"You are not logged in"}>
          <div className="absolute flex justify-center items-center text-white text-2xl cursor-not-allowed inset-0 bg-stone-900/80 z-[100]">
            {/* <ConnectWallet /> */}
          </div>
        </HoverText>
      )}

      <div className="w-full max-w-3xl shadow-xl flex flex-col min-h-[80vh] animate-fade-in">
        <div className="mb-5 w-full text-center text-wrap">
          <p className="text-amber-300 text-3xl drop-shadow">{username}</p>
          {account && (
            <button
              className="underline text-[10px] text-white cursor-pointer"
              onClick={() => disconnect()}
            >
              Logout
            </button>
          )}
        </div>

        <div className="text-sm text-gray-400 mb-5 text-center p-2  border border-gray-600">
          Onchain Address:{" "}
          <span
            className="text-white cursor-pointer hover:text-amber-300"
            onClick={() => copyToClipboard(address)}
          >
            {truncateAddress(address)}
          </span>
        </div>

        <div className="flex justify-around flex-wrap gap-3 text-center mb-5">
          <div className="bg-gray-800 p-4  shadow text-white flex-1 min-w-[140px] border border-gray-600 hover:-translate-y-1 hover:shadow-md transition">
            <div className="text-lg">Token Balances</div>
            <button
              onClick={() => controller.controller.openProfile("inventory")}
              className="text-sm cursor-pointer text-amber-300 underline"
            >
              View your token balances
            </button>
          </div>
          <div className="bg-gray-800 p-4  shadow text-white flex-1 min-w-[140px] border border-gray-600 hover:-translate-y-1 hover:shadow-md transition">
            <div className="text-lg">Games Won</div>
            <div className="text-xl font-semibold">
              {player?.number_of_games_won}
            </div>
          </div>
          <div className="bg-gray-800 p-4 shadow text-white flex-1 min-w-[140px] border border-gray-600 hover:-translate-y-1 hover:shadow-md transition">
            <div className="text-lg">Leaderboard position</div>
            <div className="text-xl font-semibold">{playerOnLeaderboard}</div>
          </div>
          <div className="bg-gray-800 p-4 shadow text-white flex-1 min-w-[140px] border border-gray-600 hover:-translate-y-1 hover:shadow-md transition">
            <div className="text-lg">Tiles Claimed</div>
            <div className="text-xl font-semibold">
              {player?.number_of_tiles_claimed}
            </div>
          </div>
        </div>

        <div className="mb-5">
          <h3 className="text-white mb-2 border-b-2 border-gray-600 pb-1">
            Recent Games{" "}
            <span
              onClick={() => {}}
              className="text-xs cursor-pointer border px-1"
            >
              View more
            </span>
          </h3>
          <ul className="space-y-2">
            {gamesPlayed.slice(0, 3).map((gamePlayed) => (
              <GameListCard
                gameId={gamePlayed.node.game_id}
                color={gamePlayed.node.color}
              />
            ))}
          </ul>
        </div>

        <div className="mb-5">
          <h3 className="text-white mb-2 border-b-2 border-gray-600 pb-1">
            Achievements{" "}
            <span
              onClick={() => {}}
              className="text-xs cursor-pointer border px-1"
            >
              View more
            </span>
          </h3>
          <ul className="flex flex-wrap gap-3">
            <li className="bg-[#242424] p-3  border border-gray-600 text-white text-center flex-1 min-w-[140px] hover:scale-110 hover:shadow-lg transition">
              Top Player
            </li>
            <li className="bg-[#242424] p-3  border border-gray-600 text-white text-center flex-1 min-w-[140px] hover:scale-110 hover:shadow-lg transition">
              Winning Streak
            </li>
            <li className="bg-[#242424] p-3  border border-gray-600 text-white text-center flex-1 min-w-[140px] hover:scale-110 hover:shadow-lg transition">
              Game Master
            </li>
          </ul>
        </div>

        <div className="mb-5">
          <h3 className="text-white mb-2 border-b-2 border-gray-600 pb-1">
            Friends{" "}
            <span
              onClick={() => {}}
              className="text-xs cursor-pointer border  px-1"
            >
              View more
            </span>
          </h3>
          <ul className="flex flex-wrap gap-3">
            <li className="bg-[#242424] p-3  border border-gray-600 text-white text-center flex-1 min-w-[140px] hover:scale-105 hover:shadow transition">
              Zone Crusher
            </li>
            <li className="bg-[#242424] p-3  border border-gray-600 text-white text-center flex-1 min-w-[140px] hover:scale-105 hover:shadow transition">
              FlipKnight
            </li>
            <li className="bg-[#242424] p-3  border border-gray-600 text-white text-center flex-1 min-w-[140px] hover:scale-105 hover:shadow transition">
              RapidRaster
            </li>
          </ul>
        </div>

        <div className="mb-5">
          <h3 className="text-white flex mb-2 border-b-2 border-gray-600 pb-1">
            Account Settings
            <span
              onClick={() => {}}
              className="text-xs cursor-pointer border px-1 text-center flex justify-center items-center"
            >
              View more
            </span>
          </h3>
          <ul className="space-y-2">
            <li className="bg-[#242424] p-3  border border-gray-600 flex justify-between text-white hover:translate-x-1 hover:bg-gray-700 transition">
              <span>Edit Profile</span> <span>&gt;</span>
            </li>
            <li className="bg-[#242424] p-3  border border-gray-600 flex justify-between text-white hover:translate-x-1 hover:bg-gray-700 transition">
              <span>Change Theme</span> <span>&gt;</span>
            </li>
            <li className="bg-[#242424] p-3  border border-gray-600 flex justify-between text-white hover:translate-x-1 hover:bg-gray-700 transition">
              <span>Notifications</span> <span>&gt;</span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Profile;
