'use client';
import { useState, useEffect, useCallback } from 'react';
import { REPOSITORIES_QUERY, RATE_LIMIT_QUERY } from '../utils/githubQueries.js';
import { processRepositoryData } from '../utils/apiHelpers.js';

const GITHUB_API_ENDPOINT = 'https://api.github.com/graphql';

// Custom hook for GitHub API integration
export function useGitHubAPI(token) {
  const [repositories, setRepositories] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [viewerLogin, setViewerLogin] = useState('');
  const [totalCount, setTotalCount] = useState(0);
  const [rateLimit, setRateLimit] = useState(null);

  // GraphQL request helper
  const makeGraphQLRequest = useCallback(async (query, variables = {}) => {
    if (!token) {
      throw new Error('GitHub token is required');
    }

    const response = await fetch(GITHUB_API_ENDPOINT, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json',
        'Accept': 'application/vnd.github.v4+json',
      },
      body: JSON.stringify({
        query,
        variables,
      }),
    });

    if (!response.ok) {
      if (response.status === 401) {
        throw new Error('Invalid GitHub token. Please check your token and try again.');
      } else if (response.status === 403) {
        throw new Error('API rate limit exceeded. Please try again later.');
      } else {
        throw new Error(`GitHub API error: ${response.status} ${response.statusText}`);
      }
    }

    const data = await response.json();

    if (data.errors) {
      throw new Error(`GraphQL errors: ${data.errors.map(e => e.message).join(', ')}`);
    }

    return data.data;
  }, [token]);

  // Fetch repositories with pagination support
  const fetchRepositories = useCallback(async (first = 100) => {
    if (!token) {
      setError('GitHub token is required');
      return;
    }

    setLoading(true);
    setError(null);

    try {
      let allRepositories = [];
      let hasNextPage = true;
      let after = null;

      // Fetch all repositories using pagination
      while (hasNextPage && allRepositories.length < 500) { // Safety limit
        const data = await makeGraphQLRequest(REPOSITORIES_QUERY, {
          first: Math.min(first, 100), // GitHub's max per page is 100
          after,
        });

        const processed = processRepositoryData(data);
        allRepositories = [...allRepositories, ...processed.repositories];

        setViewerLogin(processed.viewerLogin);
        setTotalCount(processed.totalCount);

        hasNextPage = processed.pageInfo?.hasNextPage || false;
        after = processed.pageInfo?.endCursor || null;

        // Break if we've fetched enough
        if (allRepositories.length >= first) {
          break;
        }
      }

      setRepositories(allRepositories.slice(0, first));
    } catch (err) {
      console.error('Error fetching repositories:', err);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [token, makeGraphQLRequest]);

  // Check rate limit
  const checkRateLimit = useCallback(async () => {
    if (!token) return;

    try {
      const data = await makeGraphQLRequest(RATE_LIMIT_QUERY);
      setRateLimit(data.rateLimit);
      return data.rateLimit;
    } catch (err) {
      console.error('Error checking rate limit:', err);
      return null;
    }
  }, [token, makeGraphQLRequest]);

  // Refresh repositories
  const refresh = useCallback(() => {
    fetchRepositories();
  }, [fetchRepositories]);

  // Auto-fetch when token changes
  useEffect(() => {
    if (token) {
      fetchRepositories();
      checkRateLimit();
    } else {
      setRepositories([]);
      setViewerLogin('');
      setTotalCount(0);
      setError(null);
    }
  }, [token, fetchRepositories, checkRateLimit]);

  return {
    repositories,
    loading,
    error,
    viewerLogin,
    totalCount,
    rateLimit,
    refresh,
    checkRateLimit,
  };
}