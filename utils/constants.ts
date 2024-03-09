export const LINK = "LINK";
export const SESSION = "SESSION";
export const TOPIC = "TOPIC";
export const TAG = "TAG";
export const LINKMIX = "LINKMIX";
export const LINKMIX_LINK = "LINKMIX_LINK";
export const NOTE = "NOTE";
export const STREAM = "STREAM";

export const GENERAL_CONTEXT = "General";
export const INBOX_CONTEXT = "Inbox";
export const LINKS_CONTEXT = "Links";
export const SESSIONS_CONTEXT = "Sessions";

export const SUMMON_API_BASE = process.env.NEXT_PUBLIC_SUMMON_API_BASE;

export const HOMEPAGE_ITEM_VIEW = "homepageItemView";
export const SEARCH_RESULT_ITEM_VIEW = "searchResultItemView";
export const SIDEBAR_VISIBLE = "sidebarVisible";
export const LIST_VIEW = "LIST";
export const CARD_VIEW = "CARD";
export const GRID_VIEW = "GRID";

export const GDRIVE = "GDRIVE";

export const queryKeys = {
  HOMEPAGE_LINKS: "homepage_links",
  HOMEPAGE_SESSIONS: "homepage_sessions",
  HOMEPAGE_STREAMS: "homepage_streams",
  PUBLIC_STREAM: "public_stream",
};

const tagColors = [
  { bg: "#ffe6e2", fg: "#ca3214" },

  { bg: "#ffe5e5", fg: "#cd2b31" },

  { bg: "#fce5f0", fg: "#d31e66" },

  { bg: "#fce5f3", fg: "#cd1d8d" },

  { bg: "#f9e5f9", fg: "#9c2bad" },

  { bg: "#f3e7fc", fg: "#793aaf" },

  { bg: "#ede9fe", fg: "#5746af" },

  { bg: "#e6edfe", fg: "#3451b2" },

  { bg: "#e1f0ff", fg: "#006adc" },

  { bg: "#d8f3f6", fg: "#0c7792" },

  { bg: "#d9f3ee", fg: "#067a6f" },

  { bg: "#ddf3e4", fg: "#18794e" },

  { bg: "#dff3df", fg: "#297c3b" },

  { bg: "#ffe8d7", fg: "#bd4b00" },

  { bg: "#f4e9dd", fg: "#886349" },

  { bg: "#d5f4fd", fg: "#0078a1" },

  { bg: "#d2f7ed", fg: "#147d6f" },

  { bg: "#e4f7c7", fg: "#5d770d" },

  { bg: "#fff8bb", fg: "#946800" },

  { bg: "#ffecbc", fg: "#ad5700" },

  { bg: "#ededed", fg: "#6f6f6f" },

  { bg: "#eeedef", fg: "#6f6e77" },

  { bg: "#eceef0", fg: "#687076" },

  { bg: "#ecefed", fg: "#6a716e" },

  { bg: "#ecefec", fg: "#6b716a" },

  { bg: "#eeeeec", fg: "#706f6c" },

  { bg: "#eeeadd", fg: "#776750" },

  { bg: "#f2e8e4", fg: "#846358" },
];

export const getTagColors = () => {
  return tagColors[Math.floor(Math.random() * tagColors.length)];
};
