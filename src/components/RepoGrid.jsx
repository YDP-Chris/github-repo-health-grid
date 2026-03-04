'use client';
import React, { useState, useMemo } from 'react';
import RepoCard from './RepoCard.jsx';
import FilterControls from './FilterControls.jsx';
import { sortRepositories, filterRepositories } from '../utils/apiHelpers.js';

const RepoGrid = ({ repositories, loading, error, viewerLogin, totalCount, onRefresh }) => {
  const [filter, setFilter] = useState('all');
  const [sortBy, setSortBy] = useState('activity');

  // Apply filtering and sorting
  const processedRepositories = useMemo(() => {
    const filtered = filterRepositories(repositories, filter, viewerLogin);
    return sortRepositories(filtered, sortBy);
  }, [repositories, filter, sortBy, viewerLogin]);

  if (loading) {
    return <LoadingSkeleton />;
  }

  if (error) {
    return <ErrorState error={error} onRetry={onRefresh} />;
  }

  if (repositories.length === 0) {
    return <EmptyState />;
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-github-primary">Repository Health Grid</h1>
          <p className="text-github-secondary mt-1">
            Monitor the health and activity of your GitHub repositories at a glance
          </p>
        </div>
        <button
          onClick={onRefresh}
          className="btn-secondary flex items-center gap-2"
          title="Refresh repositories"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
          </svg>
          <span className="hidden sm:inline">Refresh</span>
        </button>
      </div>

      {/* Controls */}
      <FilterControls
        filter={filter}
        onFilterChange={setFilter}
        sortBy={sortBy}
        onSortChange={setSortBy}
        repositoryCount={processedRepositories.length}
        totalCount={totalCount}
        viewerLogin={viewerLogin}
      />

      {/* Grid */}
      {processedRepositories.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {processedRepositories.map((repo) => (
            <RepoCard
              key={repo.id}
              repository={repo}
              viewerLogin={viewerLogin}
            />
          ))}
        </div>
      ) : (
        <NoResultsState filter={filter} onClearFilter={() => setFilter('all')} />
      )}
    </div>
  );
};

// Loading skeleton component
const LoadingSkeleton = () => (
  <div className="space-y-6">
    <div className="animate-pulse">
      <div className="h-8 bg-github-surface rounded w-1/3 mb-2"></div>
      <div className="h-4 bg-github-surface rounded w-2/3"></div>
    </div>

    <div className="bg-github-surface border border-github-border rounded-lg p-4">
      <div className="animate-pulse flex space-x-4">
        <div className="h-4 bg-github-border rounded w-20"></div>
        <div className="h-4 bg-github-border rounded w-32"></div>
      </div>
    </div>

    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      {Array.from({ length: 8 }).map((_, index) => (
        <div
          key={index}
          className="bg-github-surface border border-github-border rounded-lg p-4 animate-pulse"
        >
          <div className="flex items-start justify-between mb-3">
            <div className="flex-1">
              <div className="h-5 bg-github-border rounded w-3/4 mb-2"></div>
              <div className="h-3 bg-github-border rounded w-1/2"></div>
            </div>
            <div className="w-3 h-3 bg-github-border rounded-full"></div>
          </div>
          <div className="h-3 bg-github-border rounded w-full mb-2"></div>
          <div className="h-3 bg-github-border rounded w-2/3 mb-4"></div>
          <div className="flex justify-between">
            <div className="h-3 bg-github-border rounded w-1/4"></div>
            <div className="h-3 bg-github-border rounded w-1/3"></div>
          </div>
        </div>
      ))}
    </div>
  </div>
);

// Error state component
const ErrorState = ({ error, onRetry }) => (
  <div className="text-center py-12">
    <div className="max-w-md mx-auto">
      <div className="w-16 h-16 mx-auto mb-4 text-github-danger">
        <svg fill="currentColor" viewBox="0 0 20 20">
          <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
        </svg>
      </div>
      <h3 className="text-lg font-medium text-github-primary mb-2">
        Failed to load repositories
      </h3>
      <p className="text-github-secondary mb-4">
        {error}
      </p>
      <button onClick={onRetry} className="btn-primary">
        Try Again
      </button>
    </div>
  </div>
);

// Empty state component
const EmptyState = () => (
  <div className="text-center py-12">
    <div className="max-w-md mx-auto">
      <div className="w-16 h-16 mx-auto mb-4 text-github-secondary">
        <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
        </svg>
      </div>
      <h3 className="text-lg font-medium text-github-primary mb-2">
        No repositories found
      </h3>
      <p className="text-github-secondary">
        Your GitHub account doesn't have any repositories, or there was an issue loading them.
      </p>
    </div>
  </div>
);

// No results for current filter
const NoResultsState = ({ filter, onClearFilter }) => (
  <div className="text-center py-12">
    <div className="max-w-md mx-auto">
      <div className="w-16 h-16 mx-auto mb-4 text-github-secondary">
        <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
        </svg>
      </div>
      <h3 className="text-lg font-medium text-github-primary mb-2">
        No repositories match your filter
      </h3>
      <p className="text-github-secondary mb-4">
        No repositories found for the selected filter: <strong>{filter}</strong>
      </p>
      <button onClick={onClearFilter} className="btn-secondary">
        Clear Filter
      </button>
    </div>
  </div>
);

export default RepoGrid;