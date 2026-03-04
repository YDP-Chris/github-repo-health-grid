import React from 'react';

const FilterControls = ({
  filter,
  onFilterChange,
  sortBy,
  onSortChange,
  repositoryCount,
  totalCount,
  viewerLogin,
}) => {
  const filterOptions = [
    { value: 'all', label: 'All repositories', count: totalCount },
    { value: 'personal', label: 'Personal', count: null },
    { value: 'organization', label: 'Organizations', count: null },
    { value: 'public', label: 'Public', count: null },
    { value: 'private', label: 'Private', count: null },
  ];

  const sortOptions = [
    { value: 'activity', label: 'Recently updated' },
    { value: 'stars', label: 'Most stars' },
    { value: 'name', label: 'Name (A-Z)' },
    { value: 'created', label: 'Recently created' },
    { value: 'issues', label: 'Most issues' },
  ];

  return (
    <div className="bg-github-surface border border-github-border rounded-lg p-4 mb-6">
      <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
        <div className="flex flex-col sm:flex-row gap-4 flex-1">
          {/* Filter Dropdown */}
          <div className="flex items-center gap-2">
            <label htmlFor="filter" className="text-sm font-medium text-github-primary whitespace-nowrap">
              Show:
            </label>
            <select
              id="filter"
              value={filter}
              onChange={(e) => onFilterChange(e.target.value)}
              className="input-field text-sm min-w-[140px]"
            >
              {filterOptions.map(option => (
                <option key={option.value} value={option.value}>
                  {option.label}
                  {option.count !== null && ` (${option.count})`}
                </option>
              ))}
            </select>
          </div>

          {/* Sort Dropdown */}
          <div className="flex items-center gap-2">
            <label htmlFor="sort" className="text-sm font-medium text-github-primary whitespace-nowrap">
              Sort by:
            </label>
            <select
              id="sort"
              value={sortBy}
              onChange={(e) => onSortChange(e.target.value)}
              className="input-field text-sm min-w-[140px]"
            >
              {sortOptions.map(option => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Repository Count */}
        <div className="text-sm text-github-secondary">
          {repositoryCount === totalCount
            ? `${repositoryCount} repositories`
            : `${repositoryCount} of ${totalCount} repositories`
          }
        </div>
      </div>

      {/* Active Filter Indicator */}
      {filter !== 'all' && (
        <div className="mt-3 pt-3 border-t border-github-border">
          <div className="flex items-center gap-2">
            <span className="text-xs text-github-secondary">Active filter:</span>
            <span className="inline-flex items-center px-2 py-1 rounded-md bg-github-accent text-white text-xs font-medium">
              {filterOptions.find(f => f.value === filter)?.label}
              <button
                onClick={() => onFilterChange('all')}
                className="ml-2 text-white hover:text-gray-200"
                aria-label="Clear filter"
              >
                ×
              </button>
            </span>
          </div>
        </div>
      )}
    </div>
  );
};

export default FilterControls;