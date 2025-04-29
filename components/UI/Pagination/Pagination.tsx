import { ArrowLeftIcon, ArrowRightIcon } from '@heroicons/react/outline';
import clsx from 'clsx';

interface Props {
  totalSize: number;
  elemsPerPage: number;
  currentPage: number;
  handlePageChange: (newPage: number) => void;
}

// for server-based pagination

const Pagination = ({
  totalSize,
  elemsPerPage,
  currentPage,
  handlePageChange,
}: Props) => {
  const totalPages = Math.ceil(totalSize / elemsPerPage);

  return (
    <div className="flex gap-x-[18px] items-center justify-center mt-10">
      <button
        onClick={() => handlePageChange(currentPage - 1)}
        disabled={currentPage === 0}
        className={clsx(
          'bg-white rounded-full flex items-center justify-center w-9 h-9',
          {
            'opacity-50 cursor-not-allowed': currentPage === 0,
          },
        )}
      >
        <ArrowLeftIcon
          strokeWidth={4}
          width={20}
          height={20}
          className="stroke-iqGradientColor"
        />
      </button>

      {Array.from({ length: totalPages }, (_, index) => (
        <button
          key={`pagination-option-${index}`}
          onClick={() => handlePageChange(index)}
          className={clsx(
            {
              'text-transparent bg-iqGradient bg-clip-text pointer-events-none':
                index === currentPage,
              'text-iqGray': index !== currentPage,
            },
            'boldText select-none hover:text-transparent bg-iqGradient bg-clip-text transition-all duration-200',
          )}
        >
          {index + 1}
        </button>
      ))}

      <button
        onClick={() => handlePageChange(currentPage + 1)}
        disabled={currentPage === totalPages - 1}
        className={clsx(
          'bg-white rounded-full flex items-center justify-center w-9 h-9',
          {
            'opacity-50 cursor-not-allowed': currentPage === totalPages - 1,
          },
        )}
      >
        <ArrowRightIcon
          strokeWidth={4}
          width={20}
          height={20}
          className="stroke-iqGradientColor"
        />
      </button>
    </div>
  );
};

export default Pagination;
