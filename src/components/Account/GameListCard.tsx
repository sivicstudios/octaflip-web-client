import { useQuery } from "@apollo/client";
import { useNavigate } from "react-router";
import { QUERY_SINGLE_GAME } from "../../utils/queries";
import { Game } from "../../dojo/typescript/models.gen";

const GameListCard = ({ gameId, color }) => {
  const { data: gameData } = useQuery(QUERY_SINGLE_GAME, {
    variables: { gameId },
  });

  const game: Game = gameData?.octaFlipGameModels?.edges[0]?.node;

  const navigate = useNavigate();
  return (
    <li
      onClick={() => navigate(`/game/${gameId}`)}
      className="cursor-pointer bg-[#242424] p-3  border border-gray-600 flex justify-between text-white hover:bg-gray-700 hover:translate-x-1 transition"
    >
      <span>Game {gameId}</span>
      <span>
        {game?.winner == color ? "Win" : game?.winner == "0x0" ? "N/A" : "Lost"}
      </span>
    </li>
  );
};

export default GameListCard;
