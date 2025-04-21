import { SearchIcon } from '@heroicons/react/outline';
import clsx from 'clsx';
import { useTranslation } from 'next-i18next';
import { useRouter } from 'next/router';
import React, { useCallback, useEffect, useRef, useState } from 'react';

const SearchBar = () => {
  const router = useRouter();
  const [input, setInput] = useState('');
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setInput(e.target.value);
  };
  const [error, setError] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const handleSubmit = useCallback(() => {
    if (input.length > 0) {
      router.push(`/search?value=${input}`);
    } else {
      setError(true);
    }
  }, [input, router]);

  const { t } = useTranslation('common');

  useEffect(() => {
    const refCopy = inputRef.current;
    const handleClickEnter = (e: KeyboardEvent) => {
      if (e.code === 'Enter') {
        handleSubmit();
      }
    };
    if (refCopy) {
      refCopy.addEventListener('keydown', (e) => handleClickEnter(e));
    }
    return () => {
      if (refCopy) {
        refCopy.removeEventListener('keydown', (e) => handleClickEnter(e));
      }
    };
  }, [handleSubmit]);
  return (
    <div className="w-full relative text-sm max-w-2xl mx-auto md:text-base h-auto  flex flex-col md:flex-row justify-center items-center">
      {/* INPUT FIELD */}
      <div className="w-full h-12 md:h-14 relative ">
        <SearchIcon className="h-full hidden pointer-events-none md:block md:absolute w-14 p-4 text-slate-400/70 top-1/2 -translate-y-1/2" />
        <input
          onFocus={() => {
            setError(false);
          }}
          ref={inputRef}
          // onSubmit={() => console.log("hello")}
          placeholder={t('browse-website') + '...'}
          value={input}
          onChange={handleInputChange}
          className={clsx(
            { 'border-iqRed': error },
            'w-full h-full py-2 pl-3 md:pl-14 pr-12 md:pr-5 outline-none rounded-xl border-2 transition-colors focus-within:border-sky-500',
          )}
        />
      </div>

      {/* BUTTON */}
      <button
        onClick={handleSubmit}
        ref={buttonRef}
        className="bg-slate-300 shrink-0 md:ml-3 md:static hover:bg-slate-400/80 md:border-2 md:hover:border-sky-500 md:bg-transparent md:hover:bg-transparent transition-colors absolute top-1 right-1 flex items-center justify-center h-10 md:h-14 w-10 md:w-auto rounded-xl"
      >
        <SearchIcon className="h-6 w-6 shrink-0 text-white md:hidden" />
        <div className="shrink-0 hidden md:block px-5 text-sky-700">
          {t('search')}
        </div>
      </button>
    </div>
  );
};

export default SearchBar;
