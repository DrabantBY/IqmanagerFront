import ArrowLeftIcon from 'public/assets/svg/arrow-prev.svg';
import ArrowRightIcon from 'public/assets/svg/arrow-next.svg';
import clsx from 'clsx';

interface Props {
  totalSize: number;
  elemsPerPage: number;
  currentPage: number;
  handlePageChange: (newPage: number) => void;
}

const Pagination = ({
  totalSize,
  elemsPerPage,
  currentPage,
  handlePageChange,
}: Props) => {
  const totalPages = Math.ceil(totalSize / elemsPerPage);

  return (
    <div
      className="
        flex flex-wrap                  
        gap-x-[18px] gap-y-2             
        items-center justify-center
        mt-10
      "
    >
      {/* ← prev */}
      <button
        onClick={() => handlePageChange(currentPage - 1)}
        disabled={currentPage === 0}
        className={clsx(
          'bg-white rounded-full w-9 h-9 flex items-center justify-center',
          { 'opacity-50 cursor-not-allowed': currentPage === 0 },
        )}
      >
        <ArrowLeftIcon
          width={20}
          height={20}
          strokeWidth={4}
          className="stroke-iqGradientColor"
        />
      </button>

      {/* все страницы – перенесутся сами, когда закончитcя ширина */}
      {Array.from({ length: totalPages }, (_, index) => (
        <button
          key={`pagination-option-${index}`}
          onClick={() => handlePageChange(index)}
          className={clsx(
            'boldText select-none transition-all duration-200',
            index === currentPage
              ? 'text-transparent bg-iqGradient bg-clip-text pointer-events-none'
              : 'text-iqGray hover:text-transparent bg-iqGradient bg-clip-text',
          )}
        >
          {index + 1}
        </button>
      ))}

      {/* next → */}
      <button
        onClick={() => handlePageChange(currentPage + 1)}
        disabled={currentPage === totalPages - 1}
        className={clsx(
          'bg-white rounded-full w-9 h-9 flex items-center justify-center',
          { 'opacity-50 cursor-not-allowed': currentPage === totalPages - 1 },
        )}
      >
        <ArrowRightIcon
          width={20}
          height={20}
          strokeWidth={4}
          className="stroke-iqGradientColor"
        />
      </button>
    </div>
  );
};

export default Pagination;
