//loca ok ?
//seo ok

import { EmojiSadIcon } from '@heroicons/react/outline';
import { useTranslation } from 'next-i18next';
import { serverSideTranslations } from 'next-i18next/serverSideTranslations';
import Head from 'next/head';
import { useRouter } from 'next/router';
import { useEffect, useState } from 'react';
import SearchPageContainer from '../../components/PAGES/Posts/SearchPageContainer';
import ErrorContainer from '../../components/UI/Errors/ErrorContainer';
import { LoaderMain } from '../../components/UI/Loaders/LoaderMain';
import { useSearchPostsQuery } from '../../store/api/iqmApi';
import { SortingOptions } from '../posts/[pid]/[page]';

const SearchPage = () => {
  const {
    currentPage,
    maxPrice,
    minPrice,
    minStars,
    postsPerPage,
    searchValue,
    sorting,
    date,
  } = useSearchPageOptions();

  const pageOptions = {
    sorting,
    currentPage,
    postsPerPage,
    searchValue,
    minPrice,
    maxPrice,
    minStars,
    date,
  };
  const { data, isLoading, error } = useSearchPostsQuery(
    {
      searchEntry: searchValue,
      page: currentPage,
      maxPrice: maxPrice,
      minPrice: minPrice,
      minStars: minStars,
      quantity: postsPerPage,
      sortingType: sorting,
      date,
    },
    {
      skip: !searchValue,
    },
  );

  const { t } = useTranslation('postspage');

  return (
    <>
      <Head>
        <title>
          {t('search') + (data ? `: ${data.searchValue}` : '')} | IQManager
        </title>
        <meta
          name="description"
          content="Organization of holidays and events in Moscow and the region. You can collect and book the event yourself. We provide constantly updated database of artists and services, the opportunity to place an ad for the service for free."
        />
      </Head>
      {isLoading && <LoaderMain />}
      {data && <SearchPageContainer data={data} pageOptions={pageOptions} />}
      {error && (
        <ErrorContainer title={'Произошла ошибка'} icon={<EmojiSadIcon />} />
      )}
    </>
  );
};

export default SearchPage;

const parseURLQuery = (query: string | string[] | undefined): string => {
  if (typeof query === 'string') return query;
  if (Array.isArray(query)) return query[0];
  return '';
};


const useSearchPageOptions = () => {
  const router = useRouter();
  const [searchValue, setSearchValue] = useState<string>(() => {
    return parseURLQuery(router.query.value);
  });
  const [currentPage, setCurrentPage] = useState<number>(() => {
    return parseInt(parseURLQuery(router.query.p)) >= 0
      ? parseInt(parseURLQuery(router.query.p))
      : 0;
  });
  const [postsPerPage, setPostsPerPage] = useState<number>(() => {
    return parseInt(parseURLQuery(router.query.perPage)) >= 8
      ? parseInt(parseURLQuery(router.query.perPage))
      : 10;
  });
  const [sorting, setSorting] = useState<SortingOptions>(() => {
    const sortingOptions = [
      'price,asc',
      'price,desc',
      'stars,asc',
      'stars,desc',
      'views,asc',
      'views,desc',
    ];
    const value = parseURLQuery(router.query.order);
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    return sortingOptions.includes(value) ? (value as any) : 'price,asc';
  });
  const [minPrice, setMinPrice] = useState<number>(() => {
    const value = parseURLQuery(router.query.minPrice);
    return parseInt(value);
  });
  const [maxPrice, setMaxPrice] = useState<number>(() => {
    const value = parseURLQuery(router.query.maxPrice);
    return parseInt(value);
  });
  const [minStars, setMinStars] = useState<number>(() => {
    const value = parseURLQuery(router.query.minRating);
    return parseInt(value);
  });
  const [date, setDate] = useState<string>(() => {
    return parseURLQuery(router.query.date);
  });

  useEffect(() => {
    setSearchValue(parseURLQuery(router.query.value));
    setCurrentPage(
      parseInt(parseURLQuery(router.query.p)) >= 0
        ? parseInt(parseURLQuery(router.query.p))
        : 0,
    );
    setPostsPerPage(
      parseInt(parseURLQuery(router.query.perPage)) >= 8
        ? parseInt(parseURLQuery(router.query.perPage))
        : 10,
    );
    setSorting(() => {
      const sortingOptions = [
        'price,asc',
        'price,desc',
        'stars,asc',
        'stars,desc',
        'views,asc',
        'views,desc',
      ];
      const value = parseURLQuery(router.query.order);
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      return sortingOptions.includes(value) ? (value as any) : 'price,asc';
    });
    setMinPrice(parseInt(parseURLQuery(router.query.minPrice)));
    setMaxPrice(parseInt(parseURLQuery(router.query.maxPrice)));
    setMinStars(parseInt(parseURLQuery(router.query.minRating)));
    setDate(parseURLQuery(router.query.date));
  }, [router?.query]);

  return {
    searchValue,
    sorting,
    postsPerPage,
    currentPage,
    minPrice,
    minStars,
    maxPrice,
    date,
  };
};

export const getStaticProps = async ({ locale }) => {
  return {
    props: {
      ...(await serverSideTranslations(locale, [
        'common',
        'header',
        'footer',
        'sidebar',
        'modals',
        'postspage',
      ])),
    },
  };
};
