import { useState } from "react";
import { motion } from "framer-motion";
import { HEX_GAME_HOUSE, TILE_COLOR } from "../utils/constants";
import clickWAV from "../assets/music/click.wav";
import useSound from "use-sound";
import { useGlobalStore } from "../store/globalStore";

const GameTile = ({
  key,
  x,
  y,
  joined,
  playerColor,
  claimTile,
}: {
  key: number;
  x: number;
  y: number;
  joined: boolean;
  playerColor: string;
  claimTile: (x: string, y: string, playerColor: string) => Promise<void>;
}) => {
  const [rotate, setRotate] = useState(true);

  const [play] = useSound(clickWAV, { volume: 0.3 });

  const getTiles = useGlobalStore((state) => state.getValue);

  const tile = getTiles(`${x}${y}`);

  const getTileColor = (): { color: string; hex: string } => {
    let tileColor: TILE_COLOR = TILE_COLOR.NONE;
    let hexTileColor: string;

    if (tile == HEX_GAME_HOUSE.GREEN) {
      tileColor = TILE_COLOR.GREEN;
      hexTileColor = HEX_GAME_HOUSE.GREEN;
    } else if (tile == HEX_GAME_HOUSE.YELLOW) {
      tileColor = TILE_COLOR.YELLOW;
      hexTileColor = HEX_GAME_HOUSE.YELLOW;
    } else {
      tileColor = TILE_COLOR.NONE;
    }

    return { color: tileColor, hex: hexTileColor };
  };

  return (
    <div key={key} onClick={() => play()}>
      <motion.button
        onClick={async () => {
          await claimTile(x.toString(), y.toString(), playerColor);
          setRotate(!rotate);
        }}
        animate={{ rotateX: rotate ? 0 : 180 }}
        transition={{ duration: 0.6 }}
        className={`w-full py-6 sm:py-8 h-10 ${
          joined
            ? playerColor == getTileColor().hex
              ? "cursor-not-allowed"
              : "cursor-grab"
            : "cursor-default"
        } rounded shadow-lg transform perspective-1000 ${
          getTileColor().color == TILE_COLOR.GREEN
            ? "bg-gradient-to-br from-green-400 to-green-600"
            : getTileColor().color == TILE_COLOR.YELLOW
            ? "bg-gradient-to-br from-yellow-500 to-orange-500"
            : "bg-stone-600"
        }`}
      >
        <div className="w-full h-full flex justify-center items-center flex-col">
          <p className="animate-pulse text-[10px] md:text-sm text-white">
            {joined && playerColor != getTileColor().hex ? "Claim" : ""}
          </p>
          <p className="animate-pulse transform rotate-180 text-[10px] md:text-sm text-white">
            {joined && playerColor != getTileColor().hex ? "Claim" : ""}
          </p>
        </div>
      </motion.button>
    </div>
  );
};

export default GameTile;
