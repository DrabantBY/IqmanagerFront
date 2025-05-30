// for server-based pagination

import { ArrowLeftIcon, ArrowRightIcon } from '@heroicons/react/outline';
import clsx from 'clsx';

interface Props {
  totalSize: number;
  elemsPerPage: number;
  currentPage: number; 
  handlePageChange: (newPage: number) => void;
}

function getVisiblePages(total: number, current: number, delta = 2) {
  if (total <= 7) return Array.from({ length: total }, (_, i) => i + 1);

  const range: (number | 'left' | 'right')[] = [1];
  const left = Math.max(2, current - delta);
  const right = Math.min(total - 1, current + delta);

  if (left > 2) range.push('left');

  for (let i = left; i <= right; i++) range.push(i);

  if (right < total - 1) range.push('right');
  range.push(total);

  return range;
}

const Pagination = ({
  totalSize,
  elemsPerPage,
  currentPage, 
  handlePageChange,
}: Props) => {
  const totalPages = Math.ceil(totalSize / elemsPerPage);
  const page1Based = currentPage + 1; 
  const visible = getVisiblePages(totalPages, page1Based);

  const goTo = (page1: number) => {
    if (page1 < 1 || page1 > totalPages) return;
    if (page1 === page1Based) return;
    handlePageChange(page1 - 1);
  };

  return (
    <div className="flex items-center justify-center gap-x-4 mt-10">
      {/* ← prev */}
      <button
        onClick={() => goTo(page1Based - 1)}
        disabled={page1Based === 1}
        className={clsx(
          'bg-white w-9 h-9 rounded-full flex items-center justify-center',
          { 'opacity-50 cursor-not-allowed': page1Based === 1 },
        )}
      >
        <ArrowLeftIcon width={20} height={20} strokeWidth={4} className="stroke-iqGradientColor" />
      </button>

      {visible.map((p, idx) =>
        p === 'left' || p === 'right' ? (
          <span key={idx} className="select-none text-iqGray">…</span>
        ) : (
          <button
            key={p}
            onClick={() => goTo(p)}
            className={clsx(
              'boldText transition-all duration-200',
              p === page1Based
                ? 'text-transparent bg-iqGradient bg-clip-text pointer-events-none'
                : 'text-iqGray hover:text-transparent bg-iqGradient bg-clip-text',
            )}
          >
            {p}
          </button>
        ),
      )}

      {/* next → */}
      <button
        onClick={() => goTo(page1Based + 1)}
        disabled={page1Based === totalPages}
        className={clsx(
          'bg-white w-9 h-9 rounded-full flex items-center justify-center',
          { 'opacity-50 cursor-not-allowed': page1Based === totalPages },
        )}
      >
        <ArrowRightIcon width={20} height={20} strokeWidth={4} className="stroke-iqGradientColor" />
      </button>
    </div>
  );
};

export default Pagination;

