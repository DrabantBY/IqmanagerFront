import { useTranslation } from 'next-i18next';
import Link from 'next/link';

interface SearchHistoryProps {
  items: string[];
  clear: () => void;
  onClose?: () => void;
}

export const SearchHistory = ({
  items,
  clear,
  onClose,
}: SearchHistoryProps) => {
  const { t } = useTranslation('modals');

  if (items.length === 0) return null;

  const handleLinkClick = () => onClose?.();

  return (
    <>
      <div className="text-sm text-slate-500/80 py-4 mt-2 border-t flex justify-between">
        <span>{t('history')}:</span>
        <button
          onClick={clear}
          className="border-b transition-colors border-transparent hover:border-slate-300"
        >
          {t('clear-history')}
        </button>
      </div>

      {items.map((item, idx) => (
        <Link key={idx} href={`/search?value=${item}`} passHref>
          <div
            onClick={handleLinkClick}
            className="py-[6px] px-2 text-sm w-full text-left hover:bg-slate-100 rounded cursor-pointer"
          >
            {item}
          </div>
        </Link>
      ))}
    </>
  );
};
