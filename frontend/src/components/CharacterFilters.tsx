'use client';

import { useQueryStates, parseAsString } from 'nuqs';

const inputClasses = 'w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500';

export function CharacterFilters() {
  const [filters, setFilters] = useQueryStates(
    {
      status: parseAsString.withDefault(''),
      gender: parseAsString.withDefault(''),
      search: parseAsString.withDefault(''),
    },
    { history: 'push', shallow: false }
  );

  return (
    <div className="bg-white p-6 rounded-lg shadow-md mb-6">
      <h2 className="text-lg font-semibold mb-4 text-gray-900">Filters</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div>
          <label htmlFor="status" className="block text-sm font-medium text-gray-700 mb-2">
            Status
          </label>
          <select
            id="status"
            value={filters.status}
            onChange={(e) => setFilters({ status: e.target.value || null })}
            className={inputClasses}
          >
            <option value="">All</option>
            <option value="ALIVE">Alive</option>
            <option value="DEAD">Dead</option>
            <option value="UNKNOWN">Unknown</option>
          </select>
        </div>

        <div>
          <label htmlFor="gender" className="block text-sm font-medium text-gray-700 mb-2">
            Gender
          </label>
          <select
            id="gender"
            value={filters.gender}
            onChange={(e) => setFilters({ gender: e.target.value || null })}
            className={inputClasses}
          >
            <option value="">All</option>
            <option value="MALE">Male</option>
            <option value="FEMALE">Female</option>
            <option value="UNKNOWN">Unknown</option>
          </select>
        </div>

        <div>
          <label htmlFor="search" className="block text-sm font-medium text-gray-700 mb-2">
            Search
          </label>
          <input
            id="search"
            type="text"
            value={filters.search}
            onChange={(e) => setFilters({ search: e.target.value || null })}
            placeholder="Search by name or description..."
            className={inputClasses}
          />
        </div>
      </div>
    </div>
  );
}
