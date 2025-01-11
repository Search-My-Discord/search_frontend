import React, { useCallback, useMemo, useState } from 'react';
import {
  Configure,
  InfiniteHits,
  InstantSearch,
  SearchBox,
} from 'react-instantsearch';
import { MEILISEARCH_CONFIG } from '../config';
import { useSearchClient } from '../hooks/useSearchClient';
import { DateRange, DiscordMessage, FilterState } from '../types';
import { getDefaultDateRange } from '../utils/date';
import { MessageCard } from './MessageCard';
import { SearchFilters } from './SearchFilters';

const DEFAULT_FILTERS: FilterState = {
  author_id: '',
  author: '',
  guild_id: '',
  guild_name: '',
  channel_id: '',
  channel_name: '',
  channel_type: '',
  parent_id: '',
  parent_name: '',
};

export const Search: React.FC = () => {
  const searchClient = useSearchClient();
  const [filters, setFilters] = useState<FilterState>(DEFAULT_FILTERS);
  const [dateRange, setDateRange] = useState<DateRange>(getDefaultDateRange());

  const handleFilterChange = useCallback(
    (key: keyof FilterState, value: string) => {
      setFilters((prev) => ({ ...prev, [key]: value }));
    },
    [],
  );

  const handleDateChange = useCallback(
    (key: keyof DateRange, value: string | null) => {
      setDateRange((prev) => ({ ...prev, [key]: value }));
    },
    [],
  );

  const filterQuery = useMemo(() => {
    const filterParts = Object.entries(filters)
      .filter(([, value]) => value)
      .map(([key, value]) => `${key} = "${value}"`);

    const startDate = dateRange.start || '1970-01-01T00:00:00';
    const endDate = dateRange.end || new Date().toISOString();
    const timestampFilter = `timestamp >= ${new Date(startDate).getTime()} AND timestamp < ${new Date(endDate).getTime()}`;

    filterParts.push(timestampFilter);
    return filterParts.join(' AND ');
  }, [filters, dateRange]);

  return (
    <div className="max-w-7xl mx-auto p-5 flex">
      <SearchFilters
        filters={filters}
        dateRange={dateRange}
        onFilterChange={handleFilterChange}
        onDateChange={handleDateChange}
      />

      <main className="flex-1">
        <InstantSearch
          indexName={MEILISEARCH_CONFIG.indexName}
          searchClient={searchClient}
        >
          <SearchBox
            placeholder="Search messages..."
            submitIconComponent={() => null}
            resetIconComponent={() => null}
            loadingIconComponent={() => null}
            className="mb-6"
          />
          <Configure filters={filterQuery} />
          <InfiniteHits<DiscordMessage>
            hitComponent={({ hit }) => (
              <MessageCard key={`${hit.id}-${hit.timestamp}`} message={hit} />
            )}
            showPrevious={false}
            classNames={{
              root: 'space-y-4',
              loadMore:
                'w-full mt-4 px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 transition-colors',
              loadPrevious: 'hidden',
              disabledLoadMore: 'opacity-50 cursor-not-allowed',
              disabledLoadPrevious: 'hidden',
            }}
          />
        </InstantSearch>
      </main>
    </div>
  );
};
