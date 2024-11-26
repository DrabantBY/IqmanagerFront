import Link from "next/link";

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
    <div className="h-auto flex flex-col md:max-w-fit">
      <div className="text-lg mb-4 font-medium">{title}</div>
      <div className="flex flex-col">
        {links.map((lk) => (
          <Link key={`desktop-footer-link-${lk.title}`} href={lk.path}>
            <a className="cursor-pointer transition-colors hover:text-orange-600">
              <div className="mb-2 min-w-max">{lk.title}</div>
            </a>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default Column;
