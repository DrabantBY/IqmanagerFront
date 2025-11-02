import ArrowLeftIcon from 'public/assets/svg/arrow-prev.svg';
import ArrowRightIcon from 'public/assets/svg/arrow-next.svg';
import clsx from 'clsx';
import { Fragment, useState } from 'react';

interface PaginationProps<T> {
  events: T[];
  itemsPerPage: number;
  onPageChange: (pageNumber: number) => void;
}

const ClientPagination = <T,>({
  events,
  itemsPerPage,
  onPageChange,
}: PaginationProps<T>) => {
  const maxPages = 5;
  const totalPages = Math.ceil(events.length / itemsPerPage);
  const [currentPage, setCurrentPage] = useState(1);
  const [currentSlide, setCurrentSlide] = useState(0);

  const returnPagesArray = () => {
    const ans: number[][] = [];
    const base = Array.from(Array(maxPages)).map((_, index) => index + 1);
    const pages = Array.from(Array(totalPages)).map((_, index) => index + 1);
    const numPaginatorPages = Math.ceil(pages.length / maxPages);

    for (let i = 0; i < numPaginatorPages; i++) {
      const currentPaginator = base
        .map((item) => item + maxPages * i)
        .filter((entry) => entry <= pages.length);
      ans.push(currentPaginator);
    }
    return ans;
  };

  const slides = returnPagesArray();

  const handlePageClick = (page: number) => {
    setCurrentPage(page);
    onPageChange(page);
  };

  return (
    <div className="flex gap-x-[18px] items-center justify-center mt-10">
      <button
        onClick={() => {
          if (currentPage > 1) {
            const newPage = currentPage - 1;
            setCurrentPage(newPage);
            onPageChange(newPage);
          }
        }}
        disabled={currentPage === 1}
        className={clsx(
          'bg-white rounded-full flex items-center justify-center w-9 h-9',
          {
            'opacity-50 cursor-not-allowed': currentPage === 1,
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
      {slides.map((slide, index) => (
        <Fragment key={`pagination-slide-${index}`}>
          {index === currentSlide && (
            <div className="flex gap-x-3">
              {slide.map((page) => (
                <button
                  key={`pagination-option-${page}`}
                  onClick={() => handlePageClick(page)}
                  className={clsx(
                    {
                      'text-transparent bg-iqGradient bg-clip-text pointer-events-none':
                        page === currentPage,
                      'text-iqGray': page !== currentPage,
                    },
                    'boldText select-none hover:text-transparent bg-iqGradient bg-clip-text transition-all duration-200',
                  )}
                >
                  {page}
                </button>
              ))}
            </div>
          )}
        </Fragment>
      ))}
      <button
        onClick={() => {
          if (currentPage < totalPages) {
            const newPage = currentPage + 1;
            setCurrentPage(newPage);
            onPageChange(newPage);
          }
        }}
        disabled={currentPage === totalPages}
        className={clsx(
          'bg-white rounded-full flex items-center justify-center w-9 h-9',
          {
            'opacity-50 cursor-not-allowed': currentPage === totalPages,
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

export default ClientPagination;
