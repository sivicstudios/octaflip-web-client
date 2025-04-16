import React from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router";

const UsernameCard = ({ text }) => {
  const navigate = useNavigate();

  const handleClick = () => {
    navigate("/account");
  };

  return (
    <motion.div
      onClick={handleClick}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.95 }}
      className="cursor-pointer max-w-[110px] bg-gradient-to-br from-yellow-600 to-yellow-800 text-white px-2 shadow-lg border-2 border-amber-500"
    >
      <motion.span
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="tracking-wider"
      >
        <p className={`${text?.length > 8 ? "truncate" : ""}`}> {text}</p>
      </motion.span>
    </motion.div>
  );
};

export default UsernameCard;
