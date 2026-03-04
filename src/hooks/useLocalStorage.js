'use client';
import { useState, useEffect } from 'react';

// Custom hook for managing localStorage with React state
export function useLocalStorage(key, initialValue) {
  // Get initial value from localStorage or use provided initial value
  const [storedValue, setStoredValue] = useState(() => {
    try {
      const item = window.localStorage.getItem(key);
      return item ? JSON.parse(item) : initialValue;
    } catch (error) {
      console.error(`Error reading localStorage key "${key}":`, error);
      return initialValue;
    }
  });

  // Return a wrapped version of useState's setter function that persists to localStorage
  const setValue = (value) => {
    try {
      // Allow value to be a function so we have the same API as useState
      const valueToStore = value instanceof Function ? value(storedValue) : value;

      // Save state
      setStoredValue(valueToStore);

      // Save to localStorage
      if (valueToStore === null || valueToStore === undefined) {
        window.localStorage.removeItem(key);
      } else {
        window.localStorage.setItem(key, JSON.stringify(valueToStore));
      }
    } catch (error) {
      console.error(`Error setting localStorage key "${key}":`, error);
    }
  };

  return [storedValue, setValue];
}

// Specialized hook for GitHub token management
export function useGitHubToken() {
  const [token, setToken] = useLocalStorage('github_token', '');

  const clearToken = () => {
    setToken('');
  };

  const isValidToken = (tokenString) => {
    // GitHub personal access tokens start with 'ghp_' (classic) or 'github_pat_' (fine-grained)
    // They are typically 40 characters for classic tokens
    return tokenString &&
           (tokenString.startsWith('ghp_') || tokenString.startsWith('github_pat_')) &&
           tokenString.length >= 30;
  };

  return {
    token,
    setToken,
    clearToken,
    isValid: isValidToken(token),
    hasToken: Boolean(token)
  };
}