import { EmojiSadIcon, SearchIcon } from '@heroicons/react/outline';
import { useTranslation } from 'next-i18next';
import Image from 'next/image';
import { useRouter } from 'next/router';
import React, { ChangeEvent, useEffect, useRef, useState } from 'react';
import { useDispatch } from 'react-redux';
import useDebounce from '../../../hooks/useDebounce';
import { useSearchPostsQuery } from '../../../store/api/iqmApi';
import { Post } from '../../../store/Posts/postsSlice';
import fallbackBase64Img from '../../../utils/fallbackBase64Img';
import { formatPrice } from '../../../utils/strings/formatPrice';
import truncateString from '../../../utils/strings/truncateString';
import Button from '../../UI/Buttons/Button';
import LoaderAbsolute from '../../UI/Loaders/LoaderAbsolute';
import { LocalesEnum } from '../LanguageAndLocation/LanguageSelection';
import { SearchHistory } from './SearchHistory';
import { useSearchHistory } from './hooks/useSearchHistory';
import clsx from 'clsx';
import st from './Search.module.scss';
import { CLIENT_SERVER_BASE } from '../../../consts/url';

interface SearchFormProps {
  onClose?: () => void;
}

const SearchForm = (props: SearchFormProps) => {
  const { onClose } = props;  
  const {
    searchHistory,
    handleAddToHistory,
    handleClearHistory,
  } = useSearchHistory();

  const { t } = useTranslation('modals');
  const inputFieldRef = useRef<HTMLInputElement>(null);
  const [input, setInput] = useState('');
  const handleInputChange = (e: ChangeEvent<HTMLInputElement>) => {
    setInput(e.target.value);
  };

  const showPostersLink = (() => {
    const keywords = ['Единственный поставщик', 'Авторские постановки'];
    const fmtInput = input.split(' ').join('').toLowerCase();
    for (const keyword of keywords) {
      const fmtKeyword = keyword.split(' ').join('').toLowerCase();
      if (fmtKeyword.includes(fmtInput) && input.length > 4) {
        return keyword;
      }
    }
    return null;
  })();
  const debouncedInput = useDebounce(input);
  const { data, isFetching, error } = useSearchPostsQuery(
    {
      searchEntry: debouncedInput,
      page: 0,
      quantity: 10,
    },
    {
      skip: input.length === 0 || debouncedInput.length === 0,
      refetchOnMountOrArgChange: true,
    },
  );
  const [searchDelay, setSearchDelay] = useState(false);
  const dispatch = useDispatch();
  const router = useRouter();
  const locale = router.locale;
  useEffect(() => {
    if (isFetching) {
      setSearchDelay(true);
    }
    let timer;
    if (searchDelay) {
      timer = setTimeout(() => {
        setSearchDelay(false);
      }, 400);
    }
    return () => {
      clearTimeout(timer);
    };
  }, [isFetching, searchDelay]);

  useEffect(() => {
    if (inputFieldRef.current) {
      inputFieldRef.current.focus();
    }

    const handleEnterPress = (e: KeyboardEvent) => {
      if (e.key === 'Enter') {
        handleAddToHistory(input);
        router.push(`/search?value=${input}`);
        onClose?.();
      }
    };
    const refCopy = inputFieldRef;
    if (refCopy.current) {
      inputFieldRef.current?.addEventListener('keyup', handleEnterPress);
    }
    return () => {
      if (refCopy.current) {
        refCopy.current?.removeEventListener('keyup', handleEnterPress);
      }
    };
  }, [dispatch, input, onClose, router]);

  const handleSelectPost = (post: Post) => {
    handleAddToHistory(post.name);
    onClose?.();
    router.push(`/post/${post.id}`);
  };
  const handleShowAll = () => {
    handleAddToHistory(input);
    onClose?.();
    router.push(`/search?value=${input}`);
  };

  const handleIconPress = () => {
    router.push(`/search?value=${input}`);
    onClose?.();
  };
  const handleRedirectToPosters = () => {
    onClose?.();
    router.push(`/posters`);
  };

  return (
    <div className="w-full h-auto  px-6 py-[6px]">
      <h3 className="w-full text-left boldText">{t('site-search')}</h3>
      <div
        className={clsx(
          'w-full h-10 p-[10px] bg-[#f5f2f2] border-2 border-transparent my-6 rounded-iqM flex items-center',
          st.inputParent,
        )}
      >
        <SearchIcon
          onClick={handleIconPress}
          width={24}
          height={24}
          className={clsx(
            'stroke-[#CCCCCC] stroke-[2px] transition-colors duration-300 shrink-0 mr-[10px]',
            st.parentSearch,
          )}
        />
        {/* <SearchIcon className="h-10 w-10 p-2 shrink-0 text-slate-500/70" /> */}
        <input
          id="SEARCH_INPUT"
          onChange={handleInputChange}
          value={input}
          placeholder={t('start-searching')}
          ref={inputFieldRef}
          className="w-full placeholder:text-sm text-sm h-full placeholder:text-iqGray  text-iqDarkGray bg-[#f5f2f2]  outline-none pr-2"
        />
      </div>
      {data && !isFetching && !searchDelay && (
        <div className="animate-fadein">
          <div className="w-full text-left text-sm text-slate-500/80">{`${t(
            'found-search-results',
          )}: ${data.numPosts}`}</div>
          <div className="animate-fadein relative rounded-lg py-6 h-auto w-full my-0 grid grid-cols-1">
            {showPostersLink ? (
              <>
                <a
                  id="posters-link"
                  onClick={handleRedirectToPosters}
                  className="w-full flex items-center justify-center h-12 mb-4 rounded-lg text-white font-medium hover:text-white bg-iqDarkGradientColor hover:bg-iqPurple transition-all cursor-pointer"
                >
                  {showPostersLink}
                </a>
              </>
            ) : (
              <></>
            )}
            {data.data.slice(0, 6).map((item) => (
              <div
                key={`search-result-${item.id}`}
                onClick={() => handleSelectPost(item)}
                className="h-12 mb-2 pr-2 rounded-lg flex justify-between items-center w-full cursor-pointer hover:bg-slate-100 transition-colors animate-fadein"
              >
                <div className="h-12 w-12 shrink-0 overflow-hidden rounded-md relative">
                  <Image
                    layout="fill"
                    objectFit="cover"
                    blurDataURL={fallbackBase64Img}
                    placeholder="blur"
                    src={`${CLIENT_SERVER_BASE}/api/downloadImage?key=${item.image}`}
                    alt={`${item.title} image`}
                  />
                </div>
                <div className="text-sm w-full mx-4 text-left font-medium overflow-hidden">
                  {truncateString(item.name, 60)}
                </div>
                <div className="sm:flex font-medium text-sm hidden w-fit shrink-0">
                  {`${formatPrice(
                    item.price,
                    item.currency,
                    locale as LocalesEnum,
                  )}`}
                </div>
              </div>
            ))}
          </div>
          <Button
            onClick={handleShowAll}
            type="button"
            style="FANCY"
            title={t('show-all-search-results')}
          />
        </div>
      )}
      {(isFetching || searchDelay) && (
        <div className="animate-fadein relative rounded-lg p-6 h-32 w-full my-6 flex items-center justify-center">
          <LoaderAbsolute size="md" borderColor="border-slate-200" />
        </div>
      )}
      {error && !isFetching && !searchDelay && (
        <div className="animate-fadein bg-slate-50 text-slate-500 rounded-lg p-6 h-32 w-full my-6 flex space-y-2 flex-col items-center justify-center">
          <EmojiSadIcon className="h-6 w-6 block " />
          <div className="text-sm">{t('error')}</div>
        </div>
      )}
      <SearchHistory
        items={searchHistory}
        clear={handleClearHistory}
        onClose={onClose}
      />
    </div>
  );
};

export default SearchForm;
