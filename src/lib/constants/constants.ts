
export const ASSISTANT_ID_COOKIE = "oc_assistant_id_v2";
// export const ASSISTANT_ID_COOKIE = "oc_assistant_id";
export const HAS_ASSISTANT_COOKIE_BEEN_SET = "has_oc_assistant_id_been_set";

export const OC_HAS_SEEN_CUSTOM_ASSISTANTS_ALERT =
    "oc_has_seen_custom_assistants_alert";
export const WEB_SEARCH_RESULTS_QUERY_PARAM = "webSearchResults";

export const ALLOWED_AUDIO_TYPES = new Set([
    "audio/mp3",
    "audio/mp4",
    "audio/mpeg",
    "audio/mpga",
    "audio/m4a",
    "audio/wav",
    "audio/webm",
]);
export const ALLOWED_AUDIO_TYPE_ENDINGS = [
    ".mp3",
    ".mpga",
    ".m4a",
    ".wav",
    ".webm",
];
export const ALLOWED_VIDEO_TYPES = new Set([
    "video/mp4",
    "video/mpeg",
    "video/webm",
]);
export const ALLOWED_VIDEO_TYPE_ENDINGS = [".mp4", ".mpeg", ".webm"];

export const CHAT_COLLAPSED_QUERY_PARAM = "chatCollapsed";
// Search limits for free users
export const SEARCH_LIMITS = {
    DAILY_SEARCH_LIMIT: 10,
    EXTREME_SEARCH_LIMIT: 5,
} as const;

export const PRICING = {
    PRO_MONTHLY: 15, // USD
    PRO_MONTHLY_INR: 1299, // INR for Indian users
} as const;

export const CURRENCIES = {
    USD: 'USD',
    INR: 'INR',
} as const;

export const SNAPSHOT_NAME = 'scira-analysis:1752127473';