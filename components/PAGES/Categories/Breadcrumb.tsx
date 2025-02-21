import { ViewGridIcon } from '@heroicons/react/outline';
import { ChevronRightIcon } from '@heroicons/react/solid';
import clsx from 'clsx';
import { useTranslation } from 'next-i18next';
import Link from 'next/link';
import { useRouter } from 'next/router';
import React, { Fragment } from 'react';
import { BreadcrumbEntry } from '../../../store/Categories/categoriesByIdSlice';

interface Props {
  data: BreadcrumbEntry[];
  currentId?: number;
  origin: 'POST_PAGE' | 'CATEGORIES_PAGE';
}

const Breadcrumb = ({ data, origin }: Props) => {
  const { t } = useTranslation('common');
  const formattedData = formatData(t('categories'), data);
  const router = useRouter();
  console.log('log')

  return (
    <div className="flex flex-row flex-wrap items-center text-sm text-slate-500 w-fit rounded">
      {formattedData.map((entry, index) => {
        const formatLink = () => {
          if (index === formattedData.length - 1 && origin === 'POST_PAGE') {
            return `/posts/${entry[1]}/0?lg=${router.locale}`;
          } else {
            return entry[1] === 0
              ? `/categories`
              : `/categories/${entry[1]}?lg=${router.locale}`;
          }
        };
        return (
          <Fragment key={`breadcrumb-entry-${entry[0]}`}>
            <Link href={formatLink()}>
              <a
                className={clsx(
                  {
                    'pointer-events-none':
                      index === formattedData.length - 1 &&
                      origin !== 'POST_PAGE',
                  },
                  'w-fit transition-colors flex flex-row justify-center mb-1 items-center last:text-indigo-800 hover:text-indigo-900 py-2 rounded cursor-pointer',
                )}
              >
                {entry[1] === 0 && <ViewGridIcon className="h-5 w-5 mr-2 " />}
                {entry[0]}
              </a>
            </Link>

            {index < formattedData.length - 1 && (
              <ChevronRightIcon className="h-4 w-4 mx-1 last:mr-0 " />
            )}
          </Fragment>
        );
      })}
    </div>
  );
};

export default Breadcrumb;

export const formatData = (categoriesString: string, data: BreadcrumbEntry[]) => {
  const trimmedData = data.filter((item) => {
    // gets gid of [null,null] entries
    return item[0] && item[1] && item[0] !== 'root';
  });
  const dataWithMainCategory: BreadcrumbEntry[] = [
    [categoriesString, 0],
    ...trimmedData.reverse(),
  ];
  return dataWithMainCategory;
  // .concat(
  // dataWithMainCategory
  // dataWithMainCategory,
  // dataWithMainCategory,
  // dataWithMainCategory
  // );
};
