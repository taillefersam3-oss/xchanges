import React from "react";
import { motion } from "framer-motion";

export default function TypingIndicator({ bubbleClass = "", label }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      className="xc-bubble-row them"
    >
      <div className={"xc-bubble them " + bubbleClass}>
        <span className="xc-typing-dots">
          <span></span><span></span><span></span>
        </span>
        {label && <span className="sr-only">{label}</span>}
      </div>
    </motion.div>
  );
}
