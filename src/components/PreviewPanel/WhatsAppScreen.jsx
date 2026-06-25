import React from "react";
import ChatScreen from "./ChatScreen.jsx";

function Ticks({ status }) {
  if (!status) return null;
  if (status === "sent") return <span className="xc-ticks">✓</span>;
  if (status === "delivered") return <span className="xc-ticks">✓✓</span>;
  return <span className="xc-ticks read">✓✓</span>;
}

export default function WhatsAppScreen({ participants, otherName, ...player }) {
  return (
    <ChatScreen
      frameClass="xc-wa"
      participants={participants}
      formatTime={player.formatTime}
      {...player}
      renderHeader={() => (
        <div className="xc-header">
          <div className="w-9 h-9 rounded-full bg-slate-500 flex items-center justify-center">🙂</div>
          <div>
            <div className="font-semibold text-[15px] leading-tight">{otherName}</div>
            <div className="text-[11px] opacity-70">
              {player.typingSender ? "typing…" : "online"}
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
        <div className="xc-composer flex items-center gap-2 text-sm opacity-70">
          <span>😊</span>
          <div className="flex-1 bg-[#2a3942] rounded-full h-8 px-3 flex items-center text-[#8696a0]">
            Message
          </div>
          <span>🎤</span>
        </div>
      )}
    />
  );
}
