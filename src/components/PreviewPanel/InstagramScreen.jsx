import React from "react";
import ChatScreen from "./ChatScreen.jsx";

export default function InstagramScreen({ participants, otherName, otherColor, ...player }) {
  return (
    <ChatScreen
      frameClass="xc-ig"
      participants={participants}
      {...player}
      renderHeader={() => (
        <div className="xc-header">
          <div
            className="w-9 h-9 rounded-full flex items-center justify-center ring-2 ring-pink-500"
            style={{ backgroundColor: otherColor }}
          >
            🙂
          </div>
          <div>
            <div className="font-semibold text-[15px] leading-tight">{otherName}</div>
            <div className="text-[11px] opacity-60">
              {player.typingSender ? "typing…" : "Active now"}
            </div>
          </div>
        </div>
      )}
      renderMeta={(m, sender, isMe, status, formatTime) => (
        <div className="xc-meta" style={{ justifyContent: isMe ? "flex-end" : "flex-start" }}>
          <span>{m.timestamp || formatTime(m)}</span>
          {isMe && status === "read" && <span className="xc-seen-dot" title="Seen" />}
        </div>
      )}
      renderComposer={() => (
        <div className="xc-composer flex items-center gap-2 text-sm">
          <span>📷</span>
          <div className="flex-1 border border-[#363636] rounded-full h-8 px-3 flex items-center text-[#8e8e8e]">
            Message...
          </div>
          <span className="w-6 h-6 rounded-full xc-send-btn flex items-center justify-center text-[11px]">
            ➤
          </span>
        </div>
      )}
    />
  );
}
