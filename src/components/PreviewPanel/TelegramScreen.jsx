import React from "react";
import ChatScreen from "./ChatScreen.jsx";

function Ticks({ status }) {
  if (!status) return null;
  if (status === "read") return <span className="xc-ticks read">✓✓</span>;
  if (status === "delivered") return <span className="xc-ticks">✓✓</span>;
  return <span className="xc-ticks">✓</span>;
}

export default function TelegramScreen({ participants, otherName, otherColor, theme = "dark", ...player }) {
  return (
    <ChatScreen
      frameClass={`xc-tg ${theme === "light" ? "light" : ""}`}
      participants={participants}
      {...player}
      renderHeader={() => (
        <div className="xc-header">
          <div
            className="w-9 h-9 rounded-full flex items-center justify-center"
            style={{ backgroundColor: otherColor }}
          >
            🙂
          </div>
          <div>
            <div className="font-semibold text-[15px] leading-tight">{otherName}</div>
            <div className="text-[11px] opacity-60">
              {player.typingSender ? "typing…" : "last seen recently"}
            </div>
          </div>
        </div>
      )}
      renderMeta={(m, sender, isMe, status, formatTime) => (
        <div className="xc-meta" style={{ justifyContent: isMe ? "flex-end" : "flex-start" }}>
          <span>{m.timestamp || formatTime(m)}</span>
          {isMe && <Ticks status={status} />}
        </div>
      )}
      renderComposer={() => (
        <div className="xc-composer flex items-center gap-2 text-sm opacity-80">
          <span>📎</span>
          <div className="flex-1 rounded-full h-8 px-3 flex items-center opacity-60 border border-current/20">
            Message
          </div>
          <span>🎤</span>
        </div>
      )}
    />
  );
}
