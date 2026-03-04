'use client';
import React, { useEffect } from 'react';
import TokenInput from './components/TokenInput.jsx';
import RepoGrid from './components/RepoGrid.jsx';
import { useGitHubToken } from './hooks/useLocalStorage.js';
import { useGitHubAPI } from './hooks/useGitHubAPI.js';

function App() {
  const { token, isValid, hasToken } = useGitHubToken();
  const {
    repositories,
    loading,
    error,
    viewerLogin,
    totalCount,
    rateLimit,
    refresh,
    checkRateLimit
  } = useGitHubAPI(isValid ? token : null);

  // Check rate limit periodically
  useEffect(() => {
    if (isValid && token) {
      checkRateLimit();
      const interval = setInterval(checkRateLimit, 300000); // Check every 5 minutes
      return () => clearInterval(interval);
    }
  }, [isValid, token, checkRateLimit]);

  const handleTokenSet = () => {
    // Token validation and API calls are handled by the useGitHubAPI hook
    // when the token changes, so we don't need to do anything here
  };

  return (
    <div className="min-h-screen bg-github-bg">
      {/* Header */}
      <header className="bg-github-surface border-b border-github-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-github-accent rounded-full flex items-center justify-center">
                <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 0C4.477 0 0 4.484 0 10.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0110 4.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.203 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.942.359.31.678.921.678 1.856 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0020 10.017C20 4.484 15.522 0 10 0z" clipRule="evenodd" />
                </svg>
              </div>
              <div>
                <h1 className="text-xl font-bold text-github-primary">
                  GitHub Repo Health Grid
                </h1>
                {viewerLogin && (
                  <p className="text-sm text-github-secondary">
                    Welcome, {viewerLogin}
                  </p>
                )}
              </div>
            </div>

            {/* Rate Limit Indicator */}
            {rateLimit && (
              <div className="text-sm text-github-secondary">
                <span className="hidden sm:inline">API calls remaining: </span>
                <span className={`font-mono ${
                  rateLimit.remaining < 1000 ? 'text-github-warning' :
                  rateLimit.remaining < 500 ? 'text-github-danger' : ''
                }`}>
                  {rateLimit.remaining.toLocaleString()}
                </span>
                <span className="hidden sm:inline">/{rateLimit.limit.toLocaleString()}</span>
              </div>
            )}
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {!hasToken || !isValid ? (
          <div className="max-w-2xl mx-auto">
            <TokenInput onTokenSet={handleTokenSet} />
          </div>
        ) : (
          <RepoGrid
            repositories={repositories}
            loading={loading}
            error={error}
            viewerLogin={viewerLogin}
            totalCount={totalCount}
            onRefresh={refresh}
          />
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-github-border mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="text-sm text-github-secondary">
              Built with React + GitHub GraphQL API
            </div>
            <div className="flex items-center gap-4 text-sm">
              <a
                href="https://docs.github.com/en/rest/overview/resources-in-the-rest-api#rate-limiting"
                target="_blank"
                rel="noopener noreferrer"
                className="text-github-secondary hover:text-github-primary transition-colors"
              >
                API Rate Limits
              </a>
              <a
                href="https://github.com/settings/tokens"
                target="_blank"
                rel="noopener noreferrer"
                className="text-github-secondary hover:text-github-primary transition-colors"
              >
                Manage Tokens
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;