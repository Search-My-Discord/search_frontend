import { instantMeiliSearch } from '@meilisearch/instant-meilisearch';
import { useMemo } from 'react';
import { MEILISEARCH_CONFIG } from '../config';

export const useSearchClient = () => {
  return useMemo(() => {
    if (!MEILISEARCH_CONFIG.url || !MEILISEARCH_CONFIG.apiKey) {
      throw new Error('Meilisearch configuration is missing');
    }
    return instantMeiliSearch(MEILISEARCH_CONFIG.url, MEILISEARCH_CONFIG.apiKey)
      .searchClient;
  }, []);
};
