import { useState } from "react";
import { motion } from "framer-motion";
import { HEX_GAME_HOUSE, TILE_COLOR } from "../utils/constants";
import clickWAV from "../assets/music/click.wav";
import useSound from "use-sound";

const Tile = ({
  key,
  x,
  y,
  tilesOfGame,
  claimTile,
}: {
  key: number;
  x: number;
  y: number;
  tilesOfGame: Array<any>;
  claimTile: (x: string, y: string) => Promise<void>;
}) => {
  const [rotate, setRotate] = useState(false);

  const [play] = useSound(clickWAV, {volume: 0.3})

  const getTileColor = (): string => {
    let tileColor: TILE_COLOR = TILE_COLOR.NONE;

    tilesOfGame.map((tile) => {
      const xTile = tile?.node?.x;
      const yTile = tile?.node?.y;
      const color = tile?.node?.color;

      if (xTile == x && yTile == y) {
        if (color == HEX_GAME_HOUSE.GREEN) {
          tileColor = TILE_COLOR.GREEN;
        } else if (color == HEX_GAME_HOUSE.YELLOW) {
          tileColor = TILE_COLOR.YELLOW;
        } else {
          tileColor = TILE_COLOR.NONE;
        }
      }
    });

    return tileColor;
  };

  return (
    <div onClick={() => play()}>
      <motion.button
        onClick={async () => {
          await claimTile(x.toString(), y.toString());
          setRotate(!rotate);
        }}
        key={key}
        animate={{ rotateX: rotate ? 0 : 180 }}
        transition={{ duration: 0.6 }}
        className={`w-full py-6 sm:py-8 h-10 rounded shadow-lg transform perspective-1000 ${
          getTileColor() == TILE_COLOR.GREEN
            ? "bg-gradient-to-br from-green-400 to-green-600"
            : getTileColor() == TILE_COLOR.YELLOW
            ? "bg-gradient-to-br from-yellow-500 to-orange-500"
            : "bg-stone-600"
        }`}
      ></motion.button>
    </div>
  );
};

export default Tile;
