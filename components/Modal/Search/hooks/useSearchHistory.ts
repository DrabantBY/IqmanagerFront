import { useState } from 'react';

export const useSearchHistory = () => {
  const [searchHistory, setSearchHistory] = useState<string[]>(() => {
    const searchHistory = JSON.parse(localStorage.getItem('searchHistory'));
    if (!searchHistory) {
      localStorage.setItem('searchHistory', JSON.stringify([]));
    }
    return searchHistory;
  });
  const handleAddToHistory = (value: string) => {
    const maxHistoryEntries = 5;
    const searchHistory = JSON.parse(localStorage.getItem('searchHistory'));
    if (!searchHistory || !Array.isArray(searchHistory)) {
      localStorage.setItem('searchHistory', JSON.stringify([]));
    }
    if (searchHistory.includes(value)) {
      return;
    }
    if (searchHistory.length > maxHistoryEntries) {
      searchHistory.pop();
    }
    localStorage.setItem(
      'searchHistory',
      JSON.stringify([value, ...searchHistory]),
    );
  };
  const handleClearHistory = () => {
    localStorage.setItem('searchHistory', JSON.stringify([]));
    setSearchHistory([]);
  };
  return { searchHistory, handleAddToHistory, handleClearHistory };
};
