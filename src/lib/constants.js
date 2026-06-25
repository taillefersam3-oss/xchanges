export const PLATFORMS = [
  { id: "whatsapp", label: "WhatsApp", icon: "🟢" },
  { id: "messenger", label: "Messenger", icon: "💬" },
  { id: "imessage", label: "iMessage", icon: "🍏" },
  { id: "instagram", label: "Instagram", icon: "📷" },
  { id: "telegram", label: "Telegram", icon: "✈️" },
];

export const AVATAR_COLORS = [
  "#F87171", "#FB923C", "#FBBF24", "#34D399",
  "#22D3EE", "#60A5FA", "#A78BFA", "#F472B6",
];

export const AVATAR_EMOJIS = ["😀", "😎", "🥳", "🤖", "👩", "👨", "🐱", "🐶", "🦊", "🌟"];

export const MESSAGE_TYPES = [
  { id: "text", label: "Text" },
  { id: "image", label: "Image (placeholder)" },
  { id: "voice", label: "Voice note (placeholder)" },
  { id: "reaction", label: "Emoji reaction" },
];

export const ANIMATION_SPEEDS = {
  slow: 1.6,
  normal: 1,
  fast: 0.5,
  instant: 0.02,
};

export const STRINGS = {
  en: {
    tagline: "Craft believable conversations",
    platform: "Platform",
    participants: "Participants",
    addParticipant: "Add participant",
    conversation: "Conversation",
    addMessage: "Add message",
    sender: "Sender",
    message: "Message",
    type: "Type",
    timestamp: "Timestamp (optional)",
    settings: "Settings",
    animSpeed: "Animation speed",
    sound: "Sound",
    chatDate: "Conversation date/time",
    uiLanguage: "UI language",
    generate: "Generate Conversation",
    reset: "Reset",
    screenshot: "Screenshot",
    exportJson: "Export JSON",
    importJson: "Import JSON",
    confirmReset: "Switching platforms will reset the conversation. Continue?",
    darkMode: "Dark mode",
    typing: "typing…",
  },
  fr: {
    tagline: "Créez des conversations crédibles",
    platform: "Plateforme",
    participants: "Participants",
    addParticipant: "Ajouter un participant",
    conversation: "Conversation",
    addMessage: "Ajouter un message",
    sender: "Expéditeur",
    message: "Message",
    type: "Type",
    timestamp: "Horodatage (optionnel)",
    settings: "Paramètres",
    animSpeed: "Vitesse d'animation",
    sound: "Son",
    chatDate: "Date/heure de la conversation",
    uiLanguage: "Langue de l'interface",
    generate: "Générer la conversation",
    reset: "Réinitialiser",
    screenshot: "Capture d'écran",
    exportJson: "Exporter JSON",
    importJson: "Importer JSON",
    confirmReset: "Changer de plateforme réinitialisera la conversation. Continuer ?",
    darkMode: "Mode sombre",
    typing: "en train d'écrire…",
  },
};

export function uid() {
  return Math.random().toString(36).slice(2, 10);
}
