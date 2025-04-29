import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import useSound from "use-sound";
import clickWAV from "../assets/music/click.wav";

const MainButton = (props) => {
  const [play] = useSound(clickWAV, { volume: 0.3 });
  return (
    <div className={`w-full max-w-[${props?.noFull ? "500px" : "700px"}]`}>
      <motion.button
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1 }}
        onClick={props.onClick}
        disabled={props.disabled}
        className="font-minor cursor-pointer mt-5 w-full bg-gradient-to-r from-amber-600 to-orange-600 hover:from-amber-700 hover:to-orange-700 text-zinc-900 font-bold py-3 rounded-none transition-all duration-200 shadow-[0_0_10px_rgba(249,115,22,0.3)] hover:shadow-[0_0_15px_rgba(249,115,22,0.5)] border-2 border-amber-500 uppercase tracking-widest"
        ref={props?.ref ? props?.ref : null}
      >
        <div
          onClick={() => play()}
          className="flex items-center justify-center text-xs"
        >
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
            {props?.text}
          </motion.span>
          {!props.noArrow && (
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
          )}
        </div>
      </motion.button>
    </div>
  );
};

export default MainButton;
