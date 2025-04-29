import { useEffect, useState } from 'react';

export const useSearchHistory = () => {
  const [searchHistory, setSearchHistory] = useState<string[]>([]);

  useEffect(() => {
    const raw = localStorage.getItem('searchHistory');
    const parsed = raw ? JSON.parse(raw) : [];
    setSearchHistory(Array.isArray(parsed) ? parsed : []);
  }, []);

  const handleAddToHistory = (value: string) => {
    const maxHistoryEntries = 5;
    const raw = localStorage.getItem('searchHistory');
    const parsed: string[] = raw ? JSON.parse(raw) : [];

    if (!Array.isArray(parsed) || parsed.includes(value)) return;

    if (parsed.length >= maxHistoryEntries) parsed.pop();

    const updated = [value, ...parsed];
    localStorage.setItem('searchHistory', JSON.stringify(updated));
    setSearchHistory(updated);
  };

  const handleClearHistory = () => {
    localStorage.setItem('searchHistory', JSON.stringify([]));
    setSearchHistory([]);
  };

  return { searchHistory, handleAddToHistory, handleClearHistory };
};
