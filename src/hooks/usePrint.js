import { useCallback } from 'react';
import { printDeed } from '../utils';

/**
 * Hook for managing print functionality.
 * Provides a print trigger and any pre/post print setup.
 */
export function usePrint() {
  const handlePrint = useCallback(() => {
    printDeed();
  }, []);

  return { handlePrint };
}
