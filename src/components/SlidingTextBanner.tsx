import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

const texts = [
  "Think fast. Flip faster. Victory awaits.",
  "Every tile counts. Join the battle now!",
  "Ready to dominate? Your tiles await!",
  "Think fast. Flip faster. Victory awaits.",
];

const SlidingTextBanner = () => {
  const [currentTextIndex, setCurrentTextIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTextIndex((prevIndex) => (prevIndex + 1) % texts.length);
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  const variants = {
    initial: { opacity: 0, y: 30 },
    animate: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: -30 },
  };

  return (
    <div className="overflow-hidden text-amber-400" style={{ fontFamily: "'Stalinist One', monospace", height: '40px' }}>
      <AnimatePresence mode="wait">
        <motion.p
          key={currentTextIndex}
          variants={variants}
          initial="initial"
          animate="animate"
          exit="exit"
          transition={{ duration: 0.5 }}
          className="text-center absolute left-0 right-0"
        >
          {texts[currentTextIndex]}
        </motion.p>
      </AnimatePresence>
    </div>
  );
};

export default SlidingTextBanner;
