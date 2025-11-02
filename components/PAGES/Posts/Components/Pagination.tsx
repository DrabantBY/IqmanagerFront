// TRANSLATION DONE
import ArrowLeftIcon from 'public/assets/svg/arrow-prev.svg';
import ArrowRightIcon from 'public/assets/svg/arrow-next.svg';
import clsx from 'clsx';
import Link from 'next/link';
import { useRouter } from 'next/router';
import { Fragment, useEffect, useState } from 'react';

interface Props {
  numPosts: number;
  postsPerPage: number;
  currentPage: number;
  linkForPagination: string;
  decrementPageBy?: number;
}

const Pagination = ({
  numPosts,
  postsPerPage,
  currentPage,
  linkForPagination,
  decrementPageBy,
}: Props) => {
  const router = useRouter();
  const maxPages = 5;

  const returnPagesArray = () => {
    const ans: number[][] = [];
    const base = Array.from(Array(maxPages)).map((_, index) => index + 1);

    const pages = Array.from(Array(Math.ceil(numPosts / postsPerPage))).map(
      (_, index) => index,
    );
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

  const [currentSlide, setCurrentSlide] = useState(() => {
    const index = Math.floor(currentPage / maxPages);
    return index >= 0 ? index : 0;
  });

  useEffect(() => {
    setCurrentSlide(Math.floor(currentPage / maxPages));
  }, [currentPage]);

  return (
    <div className="flex gap-x-[18px] max-w-[200px] items-center">
      <div className="bg-white rounded-full flex items-center justify-center shrink-0 w-9 h-9">
        <ArrowLeftIcon
          strokeWidth={4}
          width={20}
          height={20}
          onClick={() => {
            if (currentPage > 0) {
              router.push(
                linkForPagination.replace(
                  'page',
                  (decrementPageBy
                    ? currentPage - decrementPageBy
                    : currentPage
                  ).toString(),
                ),
              );
            }
          }}
          className={clsx(
            {
              'stroke-iqGray pointer-events-none cursor-default':
                currentPage === 0,
              'opacity-100 stroke-iqGradientColor cursor-pointer':
                currentPage > 0,
            },
            'shrink-0',
          )}
        />
      </div>

      {slides.map((slide, index) => (
        <Fragment key={`pagination-slide-${index}`}>
          {index === currentSlide && (
            <div className="flex gap-x-3">
              {slide.map((page) => {
                const link = linkForPagination.replace(
                  'page',
                  (decrementPageBy ? page - decrementPageBy : page).toString(),
                );
                return (
                  <Link
                    key={`pagination-option-${page}`}
                    href={link}
                    className={clsx(
                      {
                        'text-transparent bg-iqGradient bg-clip-text pointer-events-none':
                          page === currentPage + 1,
                        'text-iqGray': page !== currentPage + 1,
                      },
                      'boldText select-none hover:text-transparent bg-iqGradient bg-clip-text transition-all duration-200',
                    )}
                  >
                    {page}
                  </Link>
                );
              })}
            </div>
          )}
        </Fragment>
      ))}

      <div className="bg-white rounded-full flex items-center justify-center shrink-0 w-9 h-9">
        <ArrowRightIcon
          strokeWidth={4}
          width={20}
          height={20}
          onClick={() => {
            const totalPages = Math.ceil(numPosts / postsPerPage);
            if (currentPage < totalPages - 1) {
              const newPage = currentPage + 1;
              router.push(
                linkForPagination.replace('page', newPage.toString()),
              );
            }
          }}
          className={clsx(
            {
              'stroke-iqGray pointer-events-none cursor-default':
                currentPage >= Math.ceil(numPosts / postsPerPage) - 1,
              'opacity-100 stroke-iqGradientColor cursor-pointer':
                currentPage < Math.ceil(numPosts / postsPerPage) - 1,
            },
            'shrink-0',
          )}
        />
      </div>
    </div>
  );
};

export default Pagination;
