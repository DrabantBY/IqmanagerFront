// TRANSLATION DONE
import {
  PostsPageOptionsType,
  SortingOptions,
} from '../../../../pages/posts/[pid]/[page]';
// import Link from 'next/link';
import { useRouter } from 'next/router';
import { useTranslation } from 'next-i18next';
// import LocationSelectionBar from './LocationSelectionBar';
import { Fragment } from 'react';
import { Listbox, Transition } from '@headlessui/react';

// import clsx from 'clsx';
import { ChevronDownIcon } from '@heroicons/react/outline';

interface Props {
  setShowMobileMenu: React.Dispatch<React.SetStateAction<boolean>>;
  sorting: SortingOptions | 'none';
  linkForSorting: string;
  pageOptions?: PostsPageOptionsType;
}
export interface LinkType {
  type: SortingOptions;
  title: string;
  link: string;
}

const Parameters = ({
  // setShowMobileMenu,
  sorting,
  linkForSorting,
  // pageOptions,
}: Props) => {
  const { t } = useTranslation('postspage');

  const links = (() => {
    return [
      {
        type: 'price,asc',
        title: t('cheap-first'),
        link: `${linkForSorting}&order=${encodeURIComponent('price,asc')}`,
      },
      {
        type: 'price,desc',
        title: t('expensive-first'),
        link: `${linkForSorting}&order=${encodeURIComponent('price,desc')}`,
      },
      {
        type: 'stars,asc',
        title: t('rating-up'),
        link: `${linkForSorting}&order=${encodeURIComponent('stars,asc')}`,
      },
      {
        type: 'stars,desc',
        title: t('rating-down'),
        link: `${linkForSorting}&order=${encodeURIComponent('stars,desc')}`,
      },
      {
        type: 'views,asc',
        title: 'Просмотры: (по возрастанию)',
        link: `${linkForSorting}&order=${encodeURIComponent('views,asc')}`,
      },
      {
        type: 'views,desc',
        title: 'Просмотры: (по убыванию)',
        link: `${linkForSorting}&order=${encodeURIComponent('views,desc')}`,
      },
    ];
  })();

  const router = useRouter();

  return (
    <div className="relative top-0 sm:min-w-[172px] md:min-w-[196px] xl:min-w-[212px]">
      <Listbox
        value={sorting}
        onChange={(e) => {
          const foundLink = links.find(
            (link) => link.type === (e as SortingOptions),
          );
          if (foundLink) {
            router.push(foundLink.link);
          }
        }}
      >
        <div className="relative">
          <Listbox.Button className="relative w-full cursor-pointer rounded-iqM bg-white py-2 pl-6 pr-12 text-center  focus-visible:border-iqPurple focus-visible:outline-none border-transparent border text-iqPurple font-bold xl:text-lg md:text-base sm:text-[13px] h-[60px] group transition-colors duration-200">
            <span className="block truncate group-hover:textGradient transition-colors duration-200">
              {links.find((link) => link.type === sorting)?.title}
            </span>
            <span className="pointer-events-none absolute top-[50%] translate-y-[-50%] right-0 flex items-center pr-6">
              <ChevronDownIcon
                className="h-5 w-5 text-iqPurple group-hover:text-iqDarkGradientColor transition-colors duration-200"
                aria-hidden="true"
              />
            </span>
          </Listbox.Button>
          <Transition
            as={Fragment}
            leave="transition ease-in duration-200"
            leaveFrom="opacity-100"
            leaveTo="opacity-0"
          >
            <Listbox.Options className="absolute mt-1 max-h-60 w-full overflow-auto rounded-iqM bg-white py-1 xl:text-lg md:text-base sm:text-[13px] text-center focus:outline-none z-10">
              {links.map((link, linkIdx) => (
                <Listbox.Option
                  key={linkIdx}
                  className={({ active }) =>
                    `relative cursor-pointer select-none py-2 px-6 font-bold ${
                      active
                        ? 'bg-white hover:text-transparent bg-iqGradient bg-clip-text transition-colors duration-200'
                        : 'text-iqPurple'
                    }`
                  }
                  value={link.type}
                >
                  {() => (
                    <>
                      <span className={`block truncate`}>{link.title}</span>
                    </>
                  )}
                </Listbox.Option>
              ))}
            </Listbox.Options>
          </Transition>
        </div>
      </Listbox>
    </div>

    // <div className="relative rounded-iqM  overflow-hidden">
    //   <select
    //     value={sorting}
    //     onChange={(e) => {
    //       // setSelectedOption(e.target.value as SortingOptions);
    //       router.push(
    //         links.find(
    //           (link) => link.type === (e.target.value as SortingOptions),
    //         ).link,
    //       );
    //     }}
    //     className="flex text-lg font-bold w-full h-full px-6 py-2 rounded-iqM appearance-none text-iqPurple"
    //   >
    //     {links.map((link) => (
    //       <option
    //         value={link.type}
    //         key={`mobile-sorting-link-${link.type}`}
    //         className={clsx(
    //           {
    //             'bg-iqGradient text-transparent bg-clip-text':
    //               sorting === link.type,
    //             ' hover:bg-iqGradient text-transparent bg-clip-text':
    //               sorting !== link.type,
    //           },
    //           'ml-3 text-center text-iqPurple w-full cursor-pointer rounded-iqM',
    //         )}
    //       >
    //         {link.title}
    //       </option>
    //     ))}
    //   </select>
    // </div>
    // <div className="flex w-full text-sm space-x-2 md:space-x-0 items-center justify-between">

    //   {/* <ul className="hidden md:flex md:items-baseline sm:h-full w-auto items-center mb-2">
    //     {t('sort-type')}:
    //     {links.map((link) => (
    //       <Link
    //         key={`desktop-sorting-link-${link.type}`}
    //         href={link.link}
    //         passHref
    //       >
    //         <li
    //           className={clsx(
    //             {
    //               'text-sky-500 border-b-sky-300': sorting === link.type,
    //               'text-slate-500/80 border-b-slate-200  border-dotted hover:text-sky-500':
    //                 sorting !== link.type,
    //             },
    //             'ml-4 transition-all border-b-2 pb-1 cursor-pointer',
    //           )}
    //         >
    //           {link.title}
    //         </li>
    //       </Link>
    //     ))}
    //   </ul> */}

    //   {/* <button
    //     onClick={() => {
    //       setShowMobileMenu(true);
    //     }}
    //     className="flex text-sm md:hidden btn-secondary sm:h-full w-fit px-2 appearance-none"
    //   >
    //     <AdjustmentsIcon className="w-5 h-5 mr-2 text-blue-500" />
    //     <span>{t('parameters')}</span>
    //   </button> */}
    // </div>

    // <div className="pb-3 space-y-4">
    //   {/* MOBILE BUTTONS */}

    // </div>
  );
};

export default Parameters;
