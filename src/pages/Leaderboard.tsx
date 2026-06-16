import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Trophy, Users, Award, Loader2, AlertTriangle } from "lucide-react";
import AnimatingBackgroundLayout from "../components/AnimatingBackground";
import { useLazyQuery, useQuery } from "@apollo/client";
import { QUERY_ALL_PLAYERS } from "../utils/queries";
import { hexToAscii } from "@dojoengine/utils";
import { postRequest, rankPlayersByScore } from "../utils/helpers";
import { useAccount } from "@starknet-react/core";
// import { ConnectWallet } from "../components/ConnectWallet";

const Leaderboard = () => {
  const [leaderboardData, setLeaderboardData] = useState<any>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const { address } = useAccount();

  const [queryAllPlayersData, {}] = useLazyQuery(QUERY_ALL_PLAYERS);

  useEffect(() => {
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

      const rankedPlayers = rankPlayersByScore(players);
      const top10Players = rankedPlayers.slice(0, 10);

      setLeaderboardData(address ? rankedPlayers : top10Players);
      setIsLoading(false);
    };

    loadPageData();
  }, [address]);

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        delayChildren: 0.3,
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
    },
  };

  return (
    <AnimatingBackgroundLayout>
      <motion.div
        className="bg-black/5 backdrop-blur-lg rounded-xl shadow-2xl w-full max-w-4xl font-major"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <div className="text-center py-6">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-orange-400">
            <Trophy className="inline-block w-8 h-8 sm:w-10 sm:h-10 mr-2 mb-1" />
            Leaderboard
          </h1>
          <p className="text-gray-400 text-sm">Top Players</p>
        </div>

        <AnimatePresence>
          {isLoading ? (
            <div className="flex justify-center items-center py-10">
              <Loader2 className="w-8 h-8 animate-spin text-yellow-400" />
              <span className="ml-3 text-yellow-400 font-medium">
                Loading Leaderboard...
              </span>
            </div>
          ) : error ? (
            <div className="text-center py-10 text-red-400">
              <AlertTriangle className="w-6 h-6 mx-auto mb-2" />
              {error}
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-white/10">
                <thead className="bg-gray-800/50">
                  <tr>
                    <th
                      scope="col"
                      className="px-4 py-3 text-left text-gray-300 font-medium text-sm"
                    >
                      Rank
                    </th>
                    <th
                      scope="col"
                      className="px-4 py-3 text-left text-gray-300 font-medium text-sm"
                    >
                      Username
                    </th>
                    <th
                      scope="col"
                      className="px-4 py-3 text-right text-gray-300 font-medium text-sm"
                    >
                      <Users className="inline-block w-4 h-4 mr-1" />{" "}
                      <span className="sm:inline">Games Won</span>
                    </th>
                    <th
                      scope="col"
                      className="px-4 py-3 text-right text-gray-300 font-medium text-sm"
                    >
                      <Award className="inline-block w-4 h-4 mr-1" />{" "}
                      <span className="sm:inline">Tiles Claimed</span>
                    </th>
                    <th
                      scope="col"
                      className="px-4 py-3 text-right text-gray-300 font-medium text-sm"
                    >
                      <Award className="inline-block w-4 h-4 mr-1" />{" "}
                      <span className="sm:inline">Score</span>
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-transparent">
                  {leaderboardData?.map((entry, index) => (
                    <motion.tr
                      key={entry.id}
                      variants={itemVariants}
                      className={`transition-colors duration-200 ${
                        index % 2 === 0
                          ? "hover:bg-white/5"
                          : "hover:bg-white/10"
                      }`}
                    >
                      <td className="px-4 py-3 text-yellow-400 font-semibold text-sm">
                        {index + 1}
                      </td>
                      <td className="px-4 py-3 text-gray-400 text-lg">
                        {entry.username}
                      </td>
                      <td className="px-4 py-3 text-white text-right text-sm font-medium">
                        {entry.number_of_games_won}
                      </td>
                      <td className="px-4 py-3 text-white text-right text-sm font-medium">
                        {entry.number_of_tiles_claimed}
                      </td>
                      <td className="px-4 py-3 text-white text-right text-sm font-medium">
                        {entry.score}
                      </td>
                    </motion.tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
          {!address && (
            <div className="text-amber-500 mt-5 mb-5 underline w-full flex justify-center items-center animate-bounce">
              {/* <ConnectWallet loginText="Login to view more" /> */}
            </div>
          )}
        </AnimatePresence>
      </motion.div>
    </AnimatingBackgroundLayout>
  );
};

export default Leaderboard;
