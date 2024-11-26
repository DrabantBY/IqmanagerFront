import { useTranslation } from 'next-i18next';
import Link from 'next/link';
import React from 'react';
import { useSearchHistory } from './hooks/useSearchHistory';
interface SearchHistoryProps {
  onClose?: () => void;
}

export const SearchHistory = (props: SearchHistoryProps) => {
  const { onClose } = props;
  const { t } = useTranslation('modals');
  const { handleClearHistory, searchHistory } = useSearchHistory();
  const toggleModalOff = () => onClose?.();
  return (
    <>
      {searchHistory.length > 0 && (
        <>
          <div className="text-sm text-slate-500/80 py-4 mt-2 border-t flex justify-between">
            <span>{t('history')}:</span>
            <button
              onClick={handleClearHistory}
              className=" border-b transition-colors border-transparent hover:border-slate-300"
            >
              {t('clear-history')}
            </button>
          </div>
          {searchHistory.map((item, idx) => (
            <Link
              key={`search-history-item-${idx}`}
              passHref
              href={`/search?value=${item}`}
            >
              <div
                onClick={toggleModalOff}
                className="py-[6px] transition-colors px-2 text-sm w-full text-left hover:bg-slate-100  rounded cursor-pointer"
              >
                {item}
              </div>
            </Link>
          ))}
        </>
      )}
    </>
  );
};
