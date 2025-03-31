import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Gamepad2, Zap, ArrowRight, Power } from "lucide-react";
import { useNavigate } from "react-router";
import { useSound } from "../context/sound-context";

const generateInitialTiles = () =>
  Array.from({ length: 64 }).map(() => Math.random() < 0.5);

const IntroAnimation = () => {
  const [tiles, setTiles] = useState(generateInitialTiles);
  const [showButton, setShowButton] = useState(false);
  const [pixelPosition, setPixelPosition] = useState({ x: 0, y: 0 });

  const { playBackgroundMusic } = useSound();
  const navigate = useNavigate();

  useEffect(() => {
    const interval = setInterval(() => {
      setTiles((prevTiles) => {
        const newTiles = [...prevTiles];
        const randomIndex = Math.floor(Math.random() * 64);
        newTiles[randomIndex] = !newTiles[randomIndex];
        return newTiles;
      });
    }, 300);

    const timer = setTimeout(() => {
      setShowButton(true);
    }, 1000);

    // Background animation interval
    const bgInterval = setInterval(() => {
      setPixelPosition({
        x: Math.floor(Math.random() * 100),
        y: Math.floor(Math.random() * 100),
      });
    }, 2000);

    return () => {
      clearTimeout(timer);
      clearInterval(interval);
      clearInterval(bgInterval);
    };
  }, []);

  return (
    <div className="flex font-black items-center justify-center h-screen bg-black overflow-hidden relative">
      {/* Background Animation Elements - Start */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {/* CRT Scanlines Effect */}
        <div className="absolute inset-0 bg-[linear-gradient(to_bottom,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[length:100%_2px] z-10 opacity-30"></div>

        {/* Grid pattern */}
        <div className="absolute inset-0 bg-[radial-gradient(rgba(255,165,0,0.05)_1px,transparent_1px)] bg-[size:20px_20px]"></div>

        {/* Vignette effect */}
        <div className="absolute inset-0 bg-[radial-gradient(circle,transparent_30%,rgba(0,0,0,0.7)_100%)]"></div>

        {/* Floating pixels */}
        <div
          className="absolute w-4 h-4 bg-yellow-500 opacity-20 rounded-sm animate-pulse"
          style={{ left: `${pixelPosition.x}%`, top: `${pixelPosition.y}%` }}
        ></div>
        <div
          className="absolute w-6 h-6 bg-orange-500 opacity-10 rounded-sm animate-bounce"
          style={{
            right: `${(pixelPosition.x + 30) % 100}%`,
            top: `${(pixelPosition.y + 50) % 100}%`,
          }}
        ></div>
        <div
          className="absolute w-3 h-3 bg-green-400 opacity-15 rounded-sm animate-ping"
          style={{
            left: `${(pixelPosition.x + 70) % 100}%`,
            bottom: `${(pixelPosition.y + 20) % 100}%`,
          }}
        ></div>

        {/* Glowing orbs */}
        <div
          className="absolute w-32 h-32 rounded-full bg-orange-500/5 blur-3xl animate-pulse"
          style={{ left: "15%", top: "20%" }}
        ></div>
        <div
          className="absolute w-40 h-40 rounded-full bg-yellow-500/5 blur-3xl animate-pulse"
          style={{ right: "25%", bottom: "15%", animationDelay: "1s" }}
        ></div>
        <div
          className="absolute w-24 h-24 rounded-full bg-green-500/5 blur-3xl animate-pulse"
          style={{ right: "10%", top: "30%", animationDelay: "1.5s" }}
        ></div>

        {/* Diagonal lines */}
        <div
          className="absolute h-[200%] w-px bg-gradient-to-b from-transparent via-yellow-500/10 to-transparent rotate-45 animate-pulse"
          style={{ left: "30%", top: "-50%" }}
        ></div>
        <div
          className="absolute h-[200%] w-px bg-gradient-to-b from-transparent via-orange-500/10 to-transparent -rotate-45 animate-pulse"
          style={{ right: "25%", top: "-50%", animationDelay: "0.7s" }}
        ></div>

        {/* Game-themed icons */}
        {/* Gamepad icon */}
        <svg
          className="absolute w-12 h-12 text-yellow-500/20 animate-[float_8s_ease-in-out_infinite]"
          style={{ left: "15%", bottom: "20%" }}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <rect x="6" y="11" width="12" height="8" rx="2" />
          <path d="M12 17v-6" />
          <path d="M8 13h8" />
          <path d="M18 8V7a2 2 0 0 0-2-2H8a2 2 0 0 0-2 2v1" />
        </svg>

        {/* Lightning icon */}
        <svg
          className="absolute w-10 h-10 text-orange-500/30 animate-[pulse_3s_ease-in-out_infinite]"
          style={{ right: "20%", top: "25%" }}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M13 2 3 14h9l-1 8 10-12h-9l1-8z" />
        </svg>

        {/* Trophy icon */}
        <svg
          className="absolute w-8 h-8 text-yellow-500/20 animate-[spin_15s_linear_infinite]"
          style={{ left: "75%", top: "15%" }}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6" />
          <path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18" />
          <path d="M4 22h16" />
          <path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22" />
          <path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22" />
          <path d="M18 2H6v7a6 6 0 0 0 12 0V2Z" />
        </svg>

        {/* Star icon */}
        <svg
          className="absolute w-6 h-6 text-green-500/30 animate-[bounce_4s_ease-in-out_infinite]"
          style={{ left: "30%", top: "70%" }}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
        </svg>

        {/* Puzzle piece */}
        <svg
          className="absolute w-9 h-9 text-orange-500/15 animate-[float_6s_ease-in-out_infinite]"
          style={{ right: "10%", bottom: "30%", animationDelay: "1s" }}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M19.439 7.85c-.049.322.059.648.289.878l1.568 1.568c.47.47.706 1.087.706 1.704s-.235 1.233-.706 1.704l-1.611 1.611a.98.98 0 0 1-.837.276c-.47-.07-.802-.48-.743-.95l.235-1.873a1.95 1.95 0 0 0-1.929-2.2l-3.334.11a1.95 1.95 0 0 1-1.929-2.2l.235-1.873c.059-.47-.272-.88-.743-.95a.98.98 0 0 0-.837.276L8 8.35c-.235.235-.47.235-.705 0L5.636 6.691a.996.996 0 0 0-1.41 0L2.58 8.338a.996.996 0 0 0 0 1.41l1.657 1.657c.235.235.235.47 0 .705l-1.657 1.657a.996.996 0 0 0 0 1.41l1.645 1.646a.996.996 0 0 0 1.41 0l1.657-1.657c.235-.235.47-.235.705 0l1.657 1.657a.996.996 0 0 0 1.41 0l1.646-1.645a.996.996 0 0 0 0-1.41l-1.657-1.657c-.235-.235-.235-.47 0-.705l1.568-1.568a1.048 1.048 0 0 1 .878-.29c.322.049.587.292.642.61l.235 1.873c.059.47.48.802.95.743l1.873-.235c.318-.055.561-.32.61-.642Z" />
        </svg>

        {/* Dice icon */}
        <svg
          className="absolute w-7 h-7 text-yellow-500/25 animate-[spin_10s_linear_infinite]"
          style={{ left: "60%", bottom: "15%" }}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <rect width="12" height="12" x="6" y="6" rx="2" ry="2" />
          <circle cx="12" cy="12" r="1" />
          <circle cx="9" cy="9" r="1" />
          <circle cx="15" cy="9" r="1" />
          <circle cx="9" cy="15" r="1" />
          <circle cx="15" cy="15" r="1" />
        </svg>

        {/* Controller icon */}
        <svg
          className="absolute w-14 h-14 text-green-500/15 animate-[float_9s_ease-in-out_infinite]"
          style={{ left: "5%", top: "40%", animationDelay: "0.5s" }}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M6 11h4" />
          <path d="M8 9v4" />
          <path d="M15 12h.01" />
          <path d="M18 10h.01" />
          <path d="M17.32 5H6.68a4 4 0 0 0-3.978 3.59c-.006.052-.01.101-.017.152C2.604 9.416 2 14.456 2 16a3 3 0 0 0 3 3c1 0 1.5-.5 2-1l1.414-1.414A2 2 0 0 1 9.828 16h4.344a2 2 0 0 1 1.414.586L17 18c.5.5 1 1 2 1a3 3 0 0 0 3-3c0-1.544-.604-6.584-.685-7.258-.007-.05-.011-.1-.017-.151A4 4 0 0 0 17.32 5z" />
        </svg>
      </div>
      {/* Background Animation Elements - End */}

      <div className="flex flex-col items-center justify-center z-10">
        <div className="grid grid-cols-8 gap-1">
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
        {showButton && (
          <>
            <motion.h1
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1 }}
              className="mt-8 text-3xl text-amber-500 -tracking-widest"
              style={{
                fontFamily: "'Stalinist One', sans-serif",
                textShadow: "3px 3px 0px rgba(0,0,0,0.3)",
              }}
            >
              OCTAFLIP
            </motion.h1>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 0.5 }}
              className="mt-2 text-xs text-amber-300/80 font-sans text-center mx-2"
              style={{ fontFamily: "'Press Start 2P', monospace" }}
            >
              Claim your tiles, dominate your world!
            </motion.p>

            <motion.button
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 1 }}
              onClick={() => {
                playBackgroundMusic();
                navigate("home");
              }}
              className="cursor-pointer mt-15 w-full bg-gradient-to-r from-amber-600 to-orange-600 hover:from-amber-700 hover:to-orange-700 text-zinc-900 font-bold py-3 rounded-none transition-all duration-200 shadow-[0_0_10px_rgba(249,115,22,0.3)] hover:shadow-[0_0_15px_rgba(249,115,22,0.5)] border-2 border-amber-500 uppercase tracking-widest"
              style={{ fontFamily: "'Press Start 2P', cursive" }}
            >
              <div className="flex items-center justify-center">
                <motion.span
                  animate={{
                    scale: [1, 1.1, 1],
                    textShadow: [
                      "0 0 0px rgba(255,255,255,0)",
                      "0 0 5px rgba(255,255,255,0.5)",
                      "0 0 0px rgba(255,255,255,0)",
                    ],
                  }}
                  transition={{
                    duration: 1.5,
                    repeat: Infinity,
                    repeatType: "loop",
                  }}
                >
                  PLAY
                </motion.span>
                <motion.div
                  animate={{
                    x: [0, 5, 0],
                    opacity: [1, 0.8, 1],
                  }}
                  transition={{
                    duration: 1,
                    repeat: Infinity,
                    repeatType: "loop",
                    ease: "easeInOut",
                  }}
                  className="ml-2"
                >
                  <ArrowRight className="h-4 w-4" />
                </motion.div>
              </div>
            </motion.button>
          </>
        )}
      </div>
    </div>
  );
};

export default IntroAnimation;
