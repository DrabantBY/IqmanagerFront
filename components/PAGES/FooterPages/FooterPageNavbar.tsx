import { ChevronDownIcon } from '@heroicons/react/outline';
import clsx from 'clsx';

import Link from 'next/link';
import { useRouter } from 'next/router';
import React from 'react';

const FooterPageNavbar = () => {
  const router = useRouter();
  const url = router.asPath;

  const aboutUsPages = [
    { name: 'О проекте', url: `/project-history` },
    { name: 'Наши партнеры', url: `/partners` },
    { name: 'Наши клиенты', url: `/clients` },
    { name: 'Контакты', url: `/contacts` },
    { name: 'Реквизиты', url: `/requisites` },
    { name: 'Политика конфиденциальности', url: `/privacy-policy` },
    { name: 'Афиша', url: `/posters` },
    { name: 'Фотоотчеты', url: `/our-events` },
  ];

  return (
    <nav className="flex mb-12">
      <div className="w-full hidden md:flex h-auto min-h-[36px] space-x-6">
        {aboutUsPages.map((page) => {
          const selected = url === page.url;
          return (
            <Link
              href={page.url}
              key={`tab-${page.name}`}
              className={clsx(
                {
                  'text-orange-600 border-b-orange-400': selected,
                  'border-transparent text-slate-500/80 ': !selected,
                },
                'h-full min-w-max text-sm py-2 cursor-pointer hover:text-orange-700 border-b-[3px] transition-all',
              )}
            >
              {page.name}
            </Link>
          );
        })}
      </div>
      <div className="md:hidden mx-auto w-full relative">
        <select
          defaultValue={url}
          className="flex w-full text-sm btn-secondary sm:h-full px-2 appearance-none"
        >
          {aboutUsPages.map((page) => {
            const selected = url === page.url;
            return (
              <option
                onClick={() => {
                  router.push(page.url);
                }}
                className={clsx(
                  {
                    'text-orange-600 border-b-orange-400': selected,
                    'border-transparent text-slate-500/80 hover:text-black':
                      !selected,
                  },
                  'h-full text-sm flex items-center justify-center w-full py-2 cursor-pointerborder-b-[3px] transition-all',
                )}
                key={`tab-${page.name}`}
              >
                {page.name}
              </option>
            );
          })}
        </select>
        <ChevronDownIcon className="absolute text-blue-500 h-5 w-5 top-1/2 right-3 -translate-y-1/2" />
      </div>
    </nav>
  );
};

export default FooterPageNavbar;
