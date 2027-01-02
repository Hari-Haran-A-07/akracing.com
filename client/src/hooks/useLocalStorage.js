import { useState, useEffect } from 'react';

const canUseLocalStorage = () =>
  typeof window !== 'undefined' && typeof window.localStorage !== 'undefined';

/**
 * Custom hook for persisting state in localStorage with SSR safety.
 * Automatically serializes/deserializes JSON values.
 *
 * @param {string} key - The localStorage key
 * @param {any} initialValue - Default value if key doesn't exist
 * @returns {[any, Function]} Stateful value and setter function
 */
const useLocalStorage = (key, initialValue) => {
  const [storedValue, setStoredValue] = useState(() => {
    if (!canUseLocalStorage() || !key) return initialValue;
    try {
      const item = window.localStorage.getItem(key);
      return item !== null ? JSON.parse(item) : initialValue;
    } catch (error) {
      console.warn('[AKR] Error reading localStorage key:', key, error);
      return initialValue;
    }
  });

  useEffect(() => {
    if (!canUseLocalStorage() || !key) return;
    try {
      window.localStorage.setItem(key, JSON.stringify(storedValue));
    } catch (error) {
      console.warn('[AKR] Error writing localStorage key:', key, error);
    }
  }, [key, storedValue]);

  return [storedValue, setStoredValue];
};

export default useLocalStorage;
