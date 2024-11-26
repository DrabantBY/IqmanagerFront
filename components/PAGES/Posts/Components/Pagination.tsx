// TRANSLATION DONE
import { ChevronLeftIcon, ChevronRightIcon } from "@heroicons/react/outline";
import Link from "next/link";
import { Fragment, useState } from "react";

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
      (_, index) => index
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
    <div className="flex justify-between w-full max-w-xl items-center self-center h-10  mt-24 mb-16">
      <ChevronLeftIcon
        onClick={() => {
          if (currentSlide > 0) {
            setCurrentSlide(currentSlide - 1);
          } else {
            return;
          }
        }}
        className={`${
          currentSlide === 0 ? "opacity-20 pointer-events-none" : "opacity-100"
        } shrink-0 h-full w-8  text-slate-800 rounded md:mr-2 p-1 cursor-pointer`}
      />

      <div className="flex grid-flow-col w-full ">
        {slides.map((slide, index) => (
          <Fragment key={`pagination-slide-${index}`}>
            {index === currentSlide && (
              <div className="flex shrink-0 w-full justify-evenly">
                {slide.map((page) => {
                  const link = linkForPagination.replace(
                    "###page###",
                    (decrementPageBy ? page - decrementPageBy : page).toString()
                  );
                  return (
                    <Link key={`pagination-option-${page}`} href={link}>
                      <a
                        className={`rounded-full select-none shrink-0 ${
                          page === currentPage + 1
                            ? "bg-sky-500 text-white hover:text-white pointer-events-none"
                            : "text-black hover:text-sky-600"
                        } hover:bg-slate-100 font-medium shrink-0 h-[33px] w-[33px] md:mx-2 flex items-center justify-center `}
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
      </div>
      <ChevronRightIcon
        onClick={() => {
          if (currentSlide < slides.length - 1) {
            setCurrentSlide(currentSlide + 1);
          } else {
            return;
          }
        }}
        className={`${
          currentSlide === slides.length - 1 || slides.length <= 1
            ? "opacity-20 pointer-events-none"
            : "opacity-100"
        } shrink-0 h-full w-8  text-slate-800 rounded md:ml-2 p-1 cursor-pointer`}
      />
    </div>
  );
};

export default Pagination;
