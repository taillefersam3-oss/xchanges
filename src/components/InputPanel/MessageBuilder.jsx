import React, { useState } from "react";
import { MESSAGE_TYPES, uid } from "../../lib/constants.js";

export default function MessageBuilder({ messages, setMessages, participants, t }) {
  const [dragIndex, setDragIndex] = useState(null);
  const [overIndex, setOverIndex] = useState(null);

  const add = () => {
    setMessages((ms) => [
      ...ms,
      {
        id: uid(),
        senderId: participants[0]?.id,
        text: "",
        type: "text",
        timestamp: "",
      },
    ]);
  };

  const update = (id, patch) =>
    setMessages((ms) => ms.map((m) => (m.id === id ? { ...m, ...patch } : m)));

  const remove = (id) => setMessages((ms) => ms.filter((m) => m.id !== id));

  const onDrop = () => {
    if (dragIndex === null || overIndex === null || dragIndex === overIndex) {
      setDragIndex(null);
      setOverIndex(null);
      return;
    }
    setMessages((ms) => {
      const copy = [...ms];
      const [moved] = copy.splice(dragIndex, 1);
      copy.splice(overIndex, 0, moved);
      return copy;
    });
    setDragIndex(null);
    setOverIndex(null);
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-2">
        <h2 className="text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
          {t.conversation}
        </h2>
        <button
          onClick={add}
          className="text-xs font-medium text-indigo-600 dark:text-indigo-400 hover:underline"
        >
          + {t.addMessage}
        </button>
      </div>

      <div className="space-y-2">
        {messages.map((m, i) => (
          <div
            key={m.id}
            draggable
            onDragStart={() => setDragIndex(i)}
            onDragOver={(e) => {
              e.preventDefault();
              setOverIndex(i);
            }}
            onDrop={onDrop}
            className={
              "rounded-lg border p-2 bg-white dark:bg-slate-800 transition " +
              (overIndex === i && dragIndex !== null
                ? "border-indigo-400 ring-1 ring-indigo-300"
                : "border-slate-200 dark:border-slate-700")
            }
          >
            <div className="flex items-center gap-2">
              <span className="cursor-grab text-slate-400 select-none">⠿</span>
              <select
                value={m.senderId}
                onChange={(e) => update(m.id, { senderId: e.target.value })}
                className="text-xs bg-transparent border border-slate-200 dark:border-slate-700 rounded px-1 py-1 outline-none"
              >
                {participants.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.emoji} {p.name}
                  </option>
                ))}
              </select>
              <select
                value={m.type}
                onChange={(e) => update(m.id, { type: e.target.value })}
                className="text-xs bg-transparent border border-slate-200 dark:border-slate-700 rounded px-1 py-1 outline-none"
              >
                {MESSAGE_TYPES.map((mt) => (
                  <option key={mt.id} value={mt.id}>
                    {mt.label}
                  </option>
                ))}
              </select>
              <input
                placeholder={t.timestamp}
                value={m.timestamp}
                onChange={(e) => update(m.id, { timestamp: e.target.value })}
                className="text-xs w-24 bg-transparent border border-slate-200 dark:border-slate-700 rounded px-1 py-1 outline-none"
              />
              <button
                onClick={() => remove(m.id)}
                className="ml-auto text-slate-400 hover:text-red-500 text-sm px-1"
              >
                ✕
              </button>
            </div>
            <textarea
              value={m.text}
              onChange={(e) => update(m.id, { text: e.target.value })}
              placeholder={
                m.type === "reaction"
                  ? "❤️ 😂 👍 ..."
                  : m.type === "text"
                  ? t.message
                  : `(${m.type} placeholder)`
              }
              rows={2}
              className="mt-2 w-full text-sm bg-transparent border border-slate-200 dark:border-slate-700 rounded px-2 py-1 outline-none resize-none text-slate-800 dark:text-slate-100"
            />
          </div>
        ))}
        {messages.length === 0 && (
          <p className="text-xs text-slate-400 italic">No messages yet — add one above.</p>
        )}
      </div>
    </div>
  );
}
