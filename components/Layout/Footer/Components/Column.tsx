import Link from 'next/link';

type LinkType = {
  title: string;
  path: string;
};
interface Props {
  title: string;
  links: LinkType[];
}
const Column = ({ title, links }: Props) => {
  return (
    <div
      data-id="column"
      className="md:row-start-1 sm:row-start-2 h-auto flex flex-col xl:gap-6 sm:gap-3 md:gap-[18px]"
    >
      <div className="xl:text-lg md:text-base sm:text-[13px] font-bold text-iqPurple hover:text-transparent hover:bg-iqGradient bg-clip-text">
        {title}
      </div>
      <div className="flex flex-col gap-6">
        {links.map((lk) => (
          <Link key={`desktop-footer-link-${lk.title}`} href={lk.path}>
            <a className="cursor-pointer text-iqDarkGray hover:text-transparent hover:bg-iqGradient bg-clip-text xl:text-sm md:text-xs sm:text-[10px] transition-colors duration-200">
              {/* <div className="mb-2 min-w-max"></div> */}
              {lk.title}
            </a>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default Column;
