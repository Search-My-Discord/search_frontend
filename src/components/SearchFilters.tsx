import React from 'react';
import { DateRange, FilterState } from '../types';
import { capitalizeLabel } from '../utils/string';

interface SearchFiltersProps {
  filters: FilterState;
  dateRange: DateRange;
  onFilterChange: (key: keyof FilterState, value: string) => void;
  onDateChange: (key: keyof DateRange, value: string | null) => void;
}

export const SearchFilters: React.FC<SearchFiltersProps> = ({
  filters,
  dateRange,
  onFilterChange,
  onDateChange,
}) => (
  <aside className="w-72 mr-5">
    <h2 className="text-xl font-bold mb-4">Filters</h2>
    {(Object.keys(filters) as Array<keyof FilterState>).map((key) => (
      <div key={key} className="mb-3">
        <label className="block">
          <span className="text-gray-700">{capitalizeLabel(key)}</span>
          <input
            type="text"
            value={filters[key]}
            onChange={(e) => onFilterChange(key, e.target.value)}
            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm 
                                 focus:border-indigo-300 focus:ring focus:ring-indigo-200 
                                 focus:ring-opacity-50"
          />
        </label>
      </div>
    ))}
    <div className="mt-6">
      <h4 className="text-lg font-semibold mb-3">Date Filter</h4>
      {(['start', 'end'] as const).map((key) => (
        <div key={key} className="mb-3">
          <label className="block">
            <span className="text-gray-700">{capitalizeLabel(key)} Date</span>
            <input
              type="datetime-local"
              value={dateRange[key] || ''}
              onChange={(e) => onDateChange(key, e.target.value)}
              className="mt-1 block w-full rounded-md border-gray-300 shadow-sm 
                                     focus:border-indigo-300 focus:ring focus:ring-indigo-200 
                                     focus:ring-opacity-50"
            />
          </label>
        </div>
      ))}
    </div>
  </aside>
);
