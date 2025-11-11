import clsx from 'clsx';

import type { ReactNode } from 'react';

interface Props {
  breadcrumb?: ReactNode;
  title: string;
  subtitle?: string;
  bannerClassName?: string;
  className?: string;
  categoryTree?: [string, string][];
  categoryTitle?: string;
}
const PageHeader = ({
  title,
  subtitle,
  breadcrumb,
  className,
  bannerClassName = '',
  categoryTree,
  categoryTitle = '',
}: Props) => {
  return (
    <div className={clsx('flex mb-4 flex-col w-full h-auto', className)}>
      {bannerClassName && (
        <div
          className={clsx(
            'pageHeaderBanner__container',
            bannerClassName,
            'flex flex-col items-baseline w-full mb-4 gap-2',
          )}
        >
          {categoryTitle && (
            <h3 className="subtitle text-white mt-4 text-center w-full">
              {categoryTitle}
            </h3>
          )}
        </div>
      )}
      <div className="breadcrumb__container w-full">
        {breadcrumb && breadcrumb}
      </div>
      <div className="pageHeader__container w-full xl:my-[100px] md:my-20 sm:my-[48px]">
        <h2
          className={clsx('title text-center mx-auto', { 'mt-3': breadcrumb })}
        >
          {title}
        </h2>
        {subtitle && (
          <h3 className="subtitle text-center mx-auto xl:mt-6 md:mt-[18px] sm:mt-3">
            {subtitle}
          </h3>
        )}
      </div>
    </div>
  );
};

export default PageHeader;
