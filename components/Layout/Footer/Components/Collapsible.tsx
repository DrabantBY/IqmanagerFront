// import { ChevronRightIcon } from '@heroicons/react/outline';
import { useState } from 'react';
import Link from 'next/link';
import clsx from 'clsx';
type LinkType = {
  title: string;
  path: string;
};
interface Props {
  title: string;
  links: LinkType[];
}
const Collapsible = ({ title, links }: Props) => {
  const [showSection, setShowSection] = useState(false);

  const toggleShowSection = () => {
    setShowSection(!showSection);
  };
  return (
    <div
      data-id="collapsible"
      className="w-full group flex flex-col sm:gap-3 h-auto items-start justify-center"
    >
      <div
        onClick={toggleShowSection}
        className={clsx(
          { 'text-transparent bg-iqGradient bg-clip-text': showSection },
          'sm:text-[13px] font-bold text-iqPurple',
        )}
      >
        {title}
      </div>
      {/* <div
        onClick={toggleShowSection}
        className="flex cursor-pointer items-center h-14 w-full"
      >
        <div>
          <ChevronRightIcon
            className={clsx(
              { 'rotate-90': showSection },
              'h-5 w-5 mx-3 transition-transform',
            )}
          />
        </div>
      </div> */}

      <div
        style={{
          height: showSection ? `${links.length * 30}px` : 0,
        }}
        className={clsx(
          'flex w-full flex-col sm:gap-3 overflow-hidden transition-[height] duration-300',
        )}
      >
        {links.map((child, child_index) => (
          <Link
            key={`footer-section-aboutUs-mobile-child-${child_index}`}
            href={child.path}
            passHref
          >
            <a className="cursor-pointer">
              <div
                className={clsx(
                  { 'opacity-100': showSection, 'opacity-0': !showSection },
                  'transition-all duration-300 delay-75 cursor-pointer text-iqDarkGray sm:text-[10px] hover:text-transparent hover:bg-iqGradient bg-clip-text',
                )}
              >
                {child.title}
              </div>
            </a>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default Collapsible;
