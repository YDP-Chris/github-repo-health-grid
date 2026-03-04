'use client';
import React, { useState } from 'react';
import { useGitHubToken } from '../hooks/useLocalStorage.js';

const TokenInput = ({ onTokenSet }) => {
  const { token, setToken, clearToken, isValid, hasToken } = useGitHubToken();
  const [inputValue, setInputValue] = useState('');
  const [showToken, setShowToken] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!inputValue.trim()) return;

    setIsSubmitting(true);

    try {
      // Basic validation
      if (!inputValue.startsWith('ghp_') && !inputValue.startsWith('github_pat_')) {
        throw new Error('Invalid token format. GitHub tokens should start with "ghp_" or "github_pat_"');
      }

      // Test the token by making a simple API call
      const response = await fetch('https://api.github.com/user', {
        headers: {
          'Authorization': `Bearer ${inputValue}`,
          'Accept': 'application/vnd.github.v3+json',
        },
      });

      if (!response.ok) {
        if (response.status === 401) {
          throw new Error('Invalid token. Please check your GitHub personal access token.');
        } else if (response.status === 403) {
          throw new Error('Token lacks required permissions or rate limit exceeded.');
        } else {
          throw new Error(`GitHub API error: ${response.status}`);
        }
      }

      // Token is valid, save it
      setToken(inputValue);
      setInputValue('');
      onTokenSet?.(inputValue);
    } catch (error) {
      alert(error.message);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleClearToken = () => {
    if (confirm('Are you sure you want to remove your GitHub token?')) {
      clearToken();
      setInputValue('');
    }
  };

  if (hasToken && isValid) {
    return (
      <div className="bg-github-surface border border-github-border rounded-lg p-6">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="text-lg font-medium text-github-primary">GitHub Token Connected</h3>
            <p className="text-sm text-github-secondary mt-1">
              Token: {showToken ? token : `${token.substring(0, 8)}...${token.slice(-4)}`}
            </p>
          </div>
          <div className="flex gap-2">
            <button
              onClick={() => setShowToken(!showToken)}
              className="text-xs text-github-secondary hover:text-github-primary"
            >
              {showToken ? 'Hide' : 'Show'}
            </button>
            <button
              onClick={handleClearToken}
              className="text-xs text-github-danger hover:underline"
            >
              Remove
            </button>
          </div>
        </div>
        <div className="flex items-center text-sm text-github-success">
          <div className="w-2 h-2 bg-github-success rounded-full mr-2"></div>
          Ready to fetch repository data
        </div>
      </div>
    );
  }

  return (
    <div className="bg-github-surface border border-github-border rounded-lg p-6">
      <div className="text-center mb-6">
        <h2 className="text-2xl font-bold text-github-primary mb-2">
          Connect Your GitHub Account
        </h2>
        <p className="text-github-secondary">
          Enter your GitHub personal access token to view your repository health dashboard
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label htmlFor="token" className="block text-sm font-medium text-github-primary mb-2">
            GitHub Personal Access Token
          </label>
          <input
            id="token"
            type="password"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            placeholder="ghp_xxxxxxxxxxxxxxxxxxxx"
            className="input-field w-full"
            required
            disabled={isSubmitting}
          />
          <p className="text-xs text-github-secondary mt-2">
            Your token is stored securely in your browser and never sent to any server except GitHub.
          </p>
        </div>

        <button
          type="submit"
          disabled={!inputValue.trim() || isSubmitting}
          className="btn-primary w-full disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isSubmitting ? 'Validating...' : 'Connect GitHub'}
        </button>
      </form>

      <div className="mt-6 p-4 bg-github-bg rounded-lg border border-github-border">
        <h4 className="text-sm font-medium text-github-primary mb-2">
          How to create a GitHub token:
        </h4>
        <ol className="text-xs text-github-secondary space-y-1">
          <li>1. Go to GitHub Settings → Developer settings → Personal access tokens</li>
          <li>2. Click "Generate new token" (classic)</li>
          <li>3. Select scopes: <code className="bg-github-surface px-1 rounded">repo</code>, <code className="bg-github-surface px-1 rounded">read:user</code></li>
          <li>4. Copy and paste the token above</li>
        </ol>
        <p className="text-xs text-github-secondary mt-2">
          <a
            href="https://github.com/settings/tokens"
            target="_blank"
            rel="noopener noreferrer"
            className="text-github-accent hover:underline"
          >
            Create token on GitHub →
          </a>
        </p>
      </div>
    </div>
  );
};

export default TokenInput;