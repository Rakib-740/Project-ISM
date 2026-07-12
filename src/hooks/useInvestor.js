import { useState, useCallback } from 'react';
import { investorService } from '../services';

/**
 * Hook for searching and selecting investors.
 * Returns search state, results, selected investor, and handler functions.
 */
export function useInvestor() {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);
  const [selectedInvestor, setSelectedInvestor] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  const search = useCallback(async (searchQuery) => {
    setQuery(searchQuery);
    if (!searchQuery.trim()) {
      setResults([]);
      return;
    }
    setIsLoading(true);
    setError(null);
    try {
      const data = await investorService.searchInvestors(searchQuery);
      setResults(data);
    } catch (err) {
      setError('বিনিয়োগকারী খুঁজে পাওয়া যায়নি।');
      setResults([]);
    } finally {
      setIsLoading(false);
    }
  }, []);

  const selectInvestor = useCallback((investor) => {
    setSelectedInvestor(investor);
    setResults([]);
    setQuery(investor.name);
  }, []);

  const clearInvestor = useCallback(() => {
    setSelectedInvestor(null);
    setQuery('');
    setResults([]);
  }, []);

  return {
    query,
    results,
    selectedInvestor,
    isLoading,
    error,
    search,
    selectInvestor,
    clearInvestor,
  };
}
