export const MEILISEARCH_CONFIG = {
  url: import.meta.env.PUBLIC_MEILISEARCH_URL,
  apiKey: import.meta.env.PUBLIC_MEILISEARCH_API_KEY,
  indexName: 'discord_messages',
} as const;
