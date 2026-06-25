# Xchanges

> Craft believable conversations.

Xchanges is a fully client-side fake-chat generator that recreates the look,
feel, and behavior of five popular messaging platforms: **WhatsApp**,
**Facebook Messenger**, **iMessage**, **Instagram DMs**, and **Telegram**.

There is no backend, no build step, and no server-side rendering — it runs
entirely in the browser using ES modules loaded straight from CDNs
(React, Framer Motion, html2canvas) with in-browser JSX transpilation via
Babel Standalone.

## Running it

Because the app uses native ES module `import`/`export`, it must be served
over `http://`/`https://` (not opened directly as a `file://` URL, which
browsers block for module loading). Any static file server works:

```bash
cd Projects/xchanges
npx serve .
# or
python -m http.server 8080
# or, if you only have Perl (e.g. Git Bash on Windows with no Node/Python):
perl serve.pl   # serves on http://localhost:8123
```

Then open the printed URL (e.g. `http://localhost:3000` or
`http://localhost:8080`) in a modern browser (Chrome, Edge, Firefox, Safari).

No `npm install` is required — all dependencies resolve via the import map
in `index.html`.

## Using the app

1. **Pick a platform** from the icon tabs at the top of the left panel.
2. **Add participants** — give each a name, emoji avatar, and color. Mark
   exactly one participant as "me" (their messages render as outgoing
   bubbles, right-aligned).
3. **Build the conversation** — add message rows, assign a sender, type the
   text, optionally pick a message type (text / image placeholder / voice
   note placeholder / emoji reaction), and drag the `⠿` handle to reorder.
4. **Adjust settings** — animation speed, sound on/off, the conversation's
   displayed date/time, and the UI chrome language (English/French).
5. Click **▶ Generate Conversation** to play the animated sequence: a typing
   indicator appears (duration scales with message length), the bubble
   slides/fades in, a platform-specific notification tone plays, and the
   delivery status walks through sent → delivered → read.
6. **Export**:
   - **Screenshot** — captures the current chat phone-frame as a PNG via
     `html2canvas`.
   - **Export JSON** — saves platform, participants, messages, and settings
     as a re-importable script.
   - **Import JSON** — loads a previously exported script back into the
     builder.

Switching platforms while a conversation is in progress prompts a
confirmation dialog, since it resets the message list.

## Project structure

```
src/
  main.jsx                     entry point, mounts <App/>
  App.jsx                      root layout, state, dark mode, reset dialog
  lib/constants.js             platforms, avatar palettes, i18n strings
  hooks/
    useAudio.js                Web Audio API tone synthesis per platform
    useConversationPlayer.js   typing/delivery/read animation sequencer
    useExport.js                screenshot (PNG) + JSON export/import
  components/
    InputPanel/
      index.jsx                 composes the left-hand builder
      PlatformSelector.jsx
      ParticipantsManager.jsx
      MessageBuilder.jsx        drag-to-reorder message rows
      SettingsPanel.jsx
    PreviewPanel/
      index.jsx                 picks the renderer for the active platform
      ChatScreen.jsx            shared phone-frame shell (header/list/composer slots)
      MessageBubble.jsx         shared bubble + content-type rendering
      TypingIndicator.jsx       shared animated dots
      WhatsAppScreen.jsx
      MessengerScreen.jsx
      IMessageScreen.jsx
      InstagramScreen.jsx
      TelegramScreen.jsx        includes light/dark theme toggle
  styles/platforms.css          scoped per-platform visual themes
```

## How the no-build setup works

`src/bootstrap.js` is a small custom module loader: it fetches each local
`.jsx`/`.js` file, strips JSX with Babel Standalone (classic
`React.createElement` runtime), and rewrites each file's *relative* import
specifiers to point at the blob URLs of their already-transformed
dependencies (loaded depth-first). Bare specifiers (`react`,
`framer-motion`, `html2canvas`) are left untouched so the browser's native
`importmap` in `index.html` resolves them straight to esm.sh. This exists
because blob-URL ES modules resolve relative imports against the blob URL
itself, not the page — so a plain `<script type="module">` graph of local
files can't naturally cross multiple files without it.

## Notes

- Sounds are synthesized in real time with the Web Audio API (no audio
  files to download), so the first interaction on the page may need a user
  gesture (e.g. clicking "Generate Conversation") before the browser allows
  audio to play — this is standard browser autoplay policy.
- Telegram has a built-in light/dark theme toggle alongside the app-level
  dark mode toggle (which only affects the builder chrome, not the chat
  preview itself).
- Tailwind is loaded via the CDN "Play" build for zero-config styling of the
  app chrome; the chat previews use hand-written CSS scoped under
  `.xc-wa`, `.xc-fb`, `.xc-im`, `.xc-ig`, `.xc-tg` to avoid Tailwind's
  utility classes fighting with pixel-accurate platform bubbles.
