/**
 * useKeyPress — listen for a specific keyboard key.
 * @param {string} key   e.g. 'Escape', 'k'
 * @param {Function} handler
 * @param {boolean} [ctrl=false]  require Ctrl/Cmd modifier
 */
import { useEffect } from 'react';

export function useKeyPress(key, handler, ctrl = false) {
  useEffect(() => {
    const onKeyDown = (e) => {
      const modifierOk = ctrl ? (e.ctrlKey || e.metaKey) : true;
      if (e.key === key && modifierOk) {
        e.preventDefault();
        handler(e);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [key, handler, ctrl]);
}
