import React from 'react';
import { motion } from 'framer-motion';

const UsernameCard = ({text}) => {
  const handleClick = () => {
    alert('Profile clicked!');
  };

  return (
    <motion.div
      onClick={handleClick}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.95 }}
      className="cursor-pointer bg-gradient-to-br from-yellow-600 to-yellow-800 text-white px-2 rounded-2xl shadow-lg border-2 border-yellow-300"
      style={{ fontFamily: "'Stalinist One', monospace" }}
    >
      <motion.span
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-[11px] tracking-wider"
      >
        {text}
      </motion.span>
    </motion.div>
  );
};

export default UsernameCard; 
