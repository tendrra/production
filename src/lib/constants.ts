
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

export const navItems = [
    { name: "Home", link: "/" },
    { name: "Studio", link: "/dashboard" },
    { name: "Doc", link: "/doc" },

    { name: "Solutions", link: "/solution" },
    { name: "Pricing", link: "/pricing" },
    { name: "About", link: "/about" },
    { name: "Contact", link: "/contact" },
];
export const mcpServers = [
    {
        "qualifiedName": "exa",
        "sercverName": "exa",
        "url": 'https://wwvnkuf89pr0s36b.public.blob.vercel-storage.com/exa.png',
        "displayName": "Exa Search",
        "description": "Fast, intelligent web search and crawling.\n\nExa combines embeddings and traditional search to deliver the best results for LLMs.",
        "useCount": 363375,
        "remote": null,
        "createdAt": "2024-12-13T15:46:50.750Z",
        "homepage": "/server"
    },
    {
        "qualifiedName": "@upstash/context7-mcp",
        "displayName": "Context7",
        'url': 'https://wwvnkuf89pr0s36b.public.blob.vercel-storage.com/context7.avif',
        "description": "Fetch up-to-date, version-specific documentation and code examples directly into your prompts. Enhance your coding experience by eliminating outdated information and hallucinated APIs. Simply add `use context7` to your questions for accurate and relevant answers.",
        "useCount": 88635,
        "remote": null,
        "createdAt": "2025-04-12T07:00:21.424Z",
        "homepage": "/server"
    },
    {
        "qualifiedName": "@sourcebot-dev/sourcebot",
        "displayName": "Sourcebot Code Search Server",
        "url": "https://wwvnkuf89pr0s36b.public.blob.vercel-storage.com/mircos.ico",
        "description": "Enable precise regex-based code search across multiple code hosts like GitHub, GitLab, and BitBucket to empower LLM agents with rich code context from remote repositories. Enhance your agents' reasoning and response quality by fetching relevant code snippets and repository information without local checkouts. Seamlessly integrate with popular MCP clients to unlock advanced code intelligence capabilities.",
        "useCount": 5030,
        "remote": null,
        "createdAt": "2025-05-08T16:20:15.667Z",
        "homepage": "/server"
    },

    {
        "qualifiedName": "@aurora-is-near/doc-aurora-dev",
        "displayName": "Aurora Documentation",
        "url": "https://wwvnkuf89pr0s36b.public.blob.vercel-storage.com/mircos.ico",
        "description": "A complete and continuously updated knowledge base for the Aurorsa ecosystem, this MCP enables developers to build on Aurora and Virtual Chains by providing technical guidance, structured documentation, configuration support, integration assistance, and troubleshooting resources. Optimized for AI agents, tools, and builders, it offers seamless access to the core capabilities of Aurora’s infrastructure through a clear and searchable interface.\n\nAurora is a next-generation blockchain infrastructure designed to support high-performance, customizable virtual chains. These virtual chains are fully interoperable blockchains that run as smart contracts on top of the NEAR Protocol, offering developers scalability, modularity, and fine-grained control over execution and economics. Built to abstract away complexity, virtual chains enable faster development, smoother integration, and a more agent-friendly architecture for on-chain applications.",
        "useCount": 8388,
        "remote": null,
        "createdAt": "2025-05-29T20:24:57.499Z",
        "homepage": "/server"
    },

    {
        "qualifiedName": "@cloudflare/",
        "displayName": "Cloudflare Playwright",
        "url": "https://wwvnkuf89pr0s36b.public.blob.vercel-storage.com/playwright.png",

        "description": "Automate browser interactions and testing through a powerful MCP server integrated with Playwright and Cloudflare Workers. Execute web navigation, element interaction, and capture screenshots or snapshots to enhance your LLM-driven workflows. Easily deploy and connect to this server to enable rich browser automation capabilities for your agents.",
        "useCount": 4049,
        "remote": null,
        "createdAt": "2025-05-03T13:00:38.828Z",
        "homepage": "/server"
    },

]