import React from "react";
import { motion } from "framer-motion";

function Content({ message }) {
  switch (message.type) {
    case "image":
      return (
        <div className="w-40 h-28 rounded-lg bg-gradient-to-br from-slate-400 to-slate-600 flex items-center justify-center text-2xl">
          🖼️
        </div>
      );
    case "voice":
      return (
        <div className="flex items-center gap-2 min-w-[140px]">
          <span>▶️</span>
          <div className="flex-1 h-1 rounded bg-white/40" />
          <span className="text-[10px] opacity-70">0:0{Math.max(1, (message.text || "").length % 9)}</span>
        </div>
      );
    case "reaction":
      return <span className="text-2xl">{message.text || "❤️"}</span>;
    default:
      return <span style={{ whiteSpace: "pre-wrap" }}>{message.text}</span>;
  }
}

export default function MessageBubble({
  message,
  isMe,
  bubbleClass = "",
  status,
  renderMeta,
  avatar,
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ type: "spring", stiffness: 420, damping: 30 }}
      className={"xc-bubble-row " + (isMe ? "me" : "them")}
    >
      {!isMe && avatar}
      <div style={{ display: "flex", flexDirection: "column", alignItems: isMe ? "flex-end" : "flex-start" }}>
        <div className={`xc-bubble ${isMe ? "me" : "them"} ${bubbleClass}`}>
          <Content message={message} />
        </div>
        {renderMeta && renderMeta(status)}
      </div>
    </motion.div>
  );
}
