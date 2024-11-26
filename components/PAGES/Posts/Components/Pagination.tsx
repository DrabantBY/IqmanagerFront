// TRANSLATION DONE
import { ArrowLeftIcon, ArrowRightIcon } from '@heroicons/react/outline';
import clsx from 'clsx';
import Link from 'next/link';
import { Fragment, useState } from 'react';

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
  // Number of pages shown in the pagination component
  const maxPages = 5;

  // return an object of type number[][] with the data to show to the user
  const returnPagesArray = () => {
    const ans: number[][] = [];
    const base = Array.from(Array(maxPages)).map((_, index) => index + 1);

    const pages = Array.from(Array(Math.ceil(numPosts / postsPerPage))).map(
      (_, index) => index,
    );
    // Количество "пролетов пагинатора" => на нулевом пролете страница 1-6, на втором 7-12 и т.д.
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

  return (
    <div className="flex gap-x-[18px] max-w-[200px] items-center">
      <div className="bg-white rounded-full flex items-center justify-center shrink-0 w-9 h-9">
        {/* toggle pagination stack, not single page */}
        <ArrowLeftIcon
          strokeWidth={4}
          width={20}
          height={20}
          onClick={() => {
            if (currentSlide > 0) {
              setCurrentSlide(currentSlide - 1);
            } else {
              return;
            }
          }}
          className={clsx(
            {
              'stroke-iqGray pointer-events-none cursor-default':
                currentSlide === 0,
              'opacity-100 stroke-iqGradientColor cursor-pointer':
                currentSlide !== 0,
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
                  <Link key={`pagination-option-${page}`} href={link}>
                    <a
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
                    </a>
                  </Link>
                );
              })}
            </div>
          )}
        </Fragment>
      ))}
      <div className="bg-white rounded-full flex items-center justify-center shrink-0 w-9 h-9">
        {/* toggle pagination stack, not single page */}
        <ArrowRightIcon
          strokeWidth={4}
          width={20}
          height={20}
          onClick={() => {
            if (currentSlide < slides.length - 1) {
              setCurrentSlide(currentSlide + 1);
            } else {
              return;
            }
          }}
          className={clsx(
            {
              'stroke-iqGray pointer-events-none cursor-default':
                currentSlide === slides.length - 1 || slides.length <= 1,
              'opacity-100 stroke-iqGradientColor cursor-pointer': !(
                currentSlide === slides.length - 1 || slides.length <= 1
              ),
            },
            'shrink-0',
          )}
        />
      </div>
    </div>
  );
};

export default Pagination;
