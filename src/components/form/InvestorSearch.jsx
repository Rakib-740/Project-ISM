import React from 'react';
import Input from '../common/Input';
import Loading from '../common/Loading';

/**
 * Search input for finding investors by name.
 * Calls onSearch with the current query on every keystroke.
 *
 * @param {{ query: string, results: Array, isLoading: boolean, error: string|null,
 *            onSearch: Function, onSelect: Function }} props
 */
function InvestorSearch({ query, results, isLoading, error, onSearch, onSelect }) {
  return (
    <div className="relative">
      <Input
        label="বিনিয়োগকারীর নাম"
        placeholder="নাম লিখুন..."
        value={query}
        onChange={(e) => onSearch(e.target.value)}
        id="investor-search"
      />

      {isLoading && (
        <div className="absolute left-0 right-0 top-full mt-1 bg-white border border-gray-200 rounded-md shadow-md p-3 z-10">
          <Loading message="খুঁজছে..." />
        </div>
      )}

      {!isLoading && results.length > 0 && (
        <ul className="absolute left-0 right-0 top-full mt-1 bg-white border border-gray-200 rounded-md shadow-md z-10 divide-y divide-gray-100 max-h-52 overflow-y-auto">
          {results.map((investor) => (
            <li key={investor.id}>
              <button
                type="button"
                onClick={() => onSelect(investor)}
                className="w-full text-left px-4 py-2.5 hover:bg-green-50 transition-colors"
              >
                <p className="text-sm font-medium text-gray-800">{investor.name}</p>
                <p className="text-xs text-gray-500">{investor.phone}</p>
              </button>
            </li>
          ))}
        </ul>
      )}

      {error && <p className="text-xs text-red-600 mt-1">{error}</p>}
    </div>
  );
}

export default InvestorSearch;
