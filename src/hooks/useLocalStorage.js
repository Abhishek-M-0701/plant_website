/**
 * useLocalStorage — React hook for synced localStorage state.
 * Drop-in replacement for useState that automatically persists.
 *
 * @param {string} key
 * @param {any} initialValue
 */
import { useState, useEffect, useCallback } from 'react';
import { lsGet, lsSet } from '../utils';

export function useLocalStorage(key, initialValue) {
  const [value, setValue] = useState(() => lsGet(key, initialValue));

  useEffect(() => {
    lsSet(key, value);
  }, [key, value]);

  const reset = useCallback(() => setValue(initialValue), [initialValue]);

  return [value, setValue, reset];
}
