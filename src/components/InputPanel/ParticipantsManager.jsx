import React from "react";
import { AVATAR_COLORS, AVATAR_EMOJIS, uid } from "../../lib/constants.js";

export default function ParticipantsManager({ participants, setParticipants, t }) {
  const update = (id, patch) =>
    setParticipants((ps) => ps.map((p) => (p.id === id ? { ...p, ...patch } : p)));

  const add = () => {
    if (participants.length >= 6) return;
    const color = AVATAR_COLORS[participants.length % AVATAR_COLORS.length];
    const emoji = AVATAR_EMOJIS[participants.length % AVATAR_EMOJIS.length];
    setParticipants((ps) => [
      ...ps,
      { id: uid(), name: `Person ${ps.length + 1}`, color, emoji, isMe: ps.length === 0 },
    ]);
  };

  const remove = (id) => {
    if (participants.length <= 2) return;
    setParticipants((ps) => ps.filter((p) => p.id !== id));
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-2">
        <h2 className="text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
          {t.participants}
        </h2>
        <button
          onClick={add}
          disabled={participants.length >= 6}
          className="text-xs font-medium text-indigo-600 dark:text-indigo-400 hover:underline disabled:opacity-40"
        >
          + {t.addParticipant}
        </button>
      </div>
      <div className="space-y-2">
        {participants.map((p) => (
          <div
            key={p.id}
            className="flex items-center gap-2 rounded-lg border border-slate-200 dark:border-slate-700 p-2"
          >
            <div
              className="w-8 h-8 rounded-full flex items-center justify-center text-sm shrink-0"
              style={{ backgroundColor: p.color }}
            >
              {p.emoji}
            </div>
            <input
              value={p.name}
              onChange={(e) => update(p.id, { name: e.target.value })}
              className="flex-1 min-w-0 bg-transparent text-sm font-medium outline-none text-slate-800 dark:text-slate-100"
            />
            <select
              value={p.emoji}
              onChange={(e) => update(p.id, { emoji: e.target.value })}
              className="bg-transparent text-sm outline-none"
            >
              {AVATAR_EMOJIS.map((e) => (
                <option key={e} value={e}>
                  {e}
                </option>
              ))}
            </select>
            <input
              type="color"
              value={p.color}
              onChange={(e) => update(p.id, { color: e.target.value })}
              className="w-6 h-6 rounded cursor-pointer border-none"
            />
            <label className="flex items-center gap-1 text-[10px] text-slate-500 dark:text-slate-400 shrink-0">
              <input
                type="radio"
                name="isMe"
                checked={!!p.isMe}
                onChange={() =>
                  setParticipants((ps) => ps.map((x) => ({ ...x, isMe: x.id === p.id })))
                }
              />
              me
            </label>
            {participants.length > 2 && (
              <button
                onClick={() => remove(p.id)}
                className="text-slate-400 hover:text-red-500 text-sm px-1"
                title="Remove"
              >
                ✕
              </button>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
