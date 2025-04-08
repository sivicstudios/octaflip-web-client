import { useEffect, useState } from "react";
import { useAccount } from "@starknet-react/core";
import { useDojoSDK } from "@dojoengine/sdk/react";
import { shortString } from "starknet";
import { useLazyQuery, useQuery } from "@apollo/client";
import {
  QUERY_GAMES_PLAYED_BY_PLAYER,
  QUERY_MANY_GAMES,
  QUERY_TOTAL_GAMES_PLAYED_BY_PLAYER,
  QUERY_TOTAL_TILES_CLAIMED_BY_PLAYER,
} from "../../utils/queries";
import { Game, PlayerInGame } from "../../dojo/typescript/models.gen";
import { copyToClipboard, truncateAddress } from "../../utils/helpers";
import GameListCard from "../../components/Account/GameListCard";

const Profile = () => {
  const [username, setUsername] = useState(null);

  const { address } = useAccount();
  const { client } = useDojoSDK();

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
  
  return (
    <div
      className="flex mb-12 justify-center items-center p-2 min-h-screen font-[\'Stalinist One\']"
      style={{ fontFamily: "'Stalinist One', monospace" }}
    >
      <div className="w-full max-w-3xl shadow-xl flex flex-col min-h-[80vh] animate-fade-in">
        <div className="flex items-center gap-6 mb-5 justify-center">
          {/* <div className="w-[100px] h-[100px] -full bg-gray-500 border-4 border-amber-300 shadow-lg animate-spin-slow hover:scale-110 transition" /> */}
          <div className="text-amber-300 text-2xl drop-shadow">{username}</div>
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
            <div className="text-lg">Games Played</div>
            <div className="text-xl font-semibold">{totalGamesPlayed}</div>
          </div>
          <div className="bg-gray-800 p-4  shadow text-white flex-1 min-w-[140px] border border-gray-600 hover:-translate-y-1 hover:shadow-md transition">
            <div className="text-lg">Games Won</div>
            <div className="text-xl font-semibold">{totalGamesWon}</div>
          </div>
          <div className="bg-gray-800 p-4 shadow text-white flex-1 min-w-[140px] border border-gray-600 hover:-translate-y-1 hover:shadow-md transition">
            <div className="text-lg">Games Lost</div>
            <div className="text-xl font-semibold">
              {totalGamesLost}
            </div>
          </div>
          <div className="bg-gray-800 p-4 shadow text-white flex-1 min-w-[140px] border border-gray-600 hover:-translate-y-1 hover:shadow-md transition">
            <div className="text-lg">Tiles Claimed</div>
            <div className="text-xl font-semibold">{totalTilesClaimed}</div>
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
