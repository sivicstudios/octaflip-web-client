import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import useSound from "use-sound";
import clickWAV from "../assets/music/click.wav";

const DrawerButton = (props) => {
  const [play] = useSound(clickWAV, { volume: 0.3 });
  return (
    <div className="w-full max-w-[700px]">
      <motion.button
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1 }}
        onClick={props.onClick}
        disabled={props.disabled}
        className="font-minor cursor-pointer w-full hover:from-amber-700 hover:to-orange-700 text-amber-500 font-bold py-3 rounded-none transition-all duration-200 shadow-[0_0_10px_rgba(249,115,22,0.3)] hover:shadow-[0_0_15px_rgba(249,115,22,0.5)] border border-amber-500 uppercase tracking-widest"
      >
        <div
          onClick={() => play()}
          className="flex items-center justify-start text-[10px] pl-5"
        >
   
            {props?.text}
        </div>
      </motion.button>
    </div>
  );
};

export default DrawerButton;
