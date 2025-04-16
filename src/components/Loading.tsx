import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";

const LOADING_TILES_LENGTH = 4;

const generateInitialTiles = () =>
  Array.from({ length: LOADING_TILES_LENGTH }).map(() => Math.random() < 0.5);

const Loading = ({ text }: { text?: string }) => {
  const [tiles, setTiles] = useState(generateInitialTiles);

  useEffect(() => {
    setInterval(() => {
      setTiles((prevTiles) => {
        const newTiles = [...prevTiles];
        const randomIndex = Math.floor(Math.random() * LOADING_TILES_LENGTH);
        newTiles[randomIndex] = !newTiles[randomIndex];
        return newTiles;
      });
    }, 300);
  }, []);

  return (
    <div className="flex flex-col font-black items-center justify-center h-screen bg-black">
      <div className="flex flex-col items-center justify-center">
        <div className="grid grid-cols-2 gap-1">
          {tiles.map((tile, i) => (
            <motion.div
              key={i}
              animate={{ rotateX: tile ? 0 : 180 }}
              transition={{ duration: 0.6 }}
              className={`w-10 h-10 rounded shadow-lg transform perspective-1000 ${
                tile
                  ? "bg-gradient-to-br from-yellow-500 to-orange-500"
                  : "bg-gradient-to-br from-green-400 to-green-600"
              }`}
            />
          ))}
        </div>
      </div>
      <p className="font-major text-white mt-2 text-[10px]">
        {text ? text : "Loading..."}
      </p>
    </div>
  );
};

export default Loading;
