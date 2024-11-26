import { ChevronRightIcon } from "@heroicons/react/outline";
import { useState } from "react";
import Link from "next/link";
type LinkType = {
  title: string;
  path: string;
};
interface Props {
  title: string;
  links: LinkType[];
}
const Collapsible = ({ title, links }: Props) => {
  const [showSection, setShowsection] = useState(false);
  return (
    <div className="w-full group flex flex-col h-auto items-start justify-center">
      <div
        onClick={() => setShowsection(!showSection)}
        className="flex cursor-pointer items-center h-14 border-b  w-full"
      >
        <div>
          <ChevronRightIcon
            className={`h-5 w-5 mx-3 transition-transform ${
              showSection ? "rotate-90" : "rotate-0"
            }`}
          />
        </div>
        <div className="text-lg font-normal">{title}</div>
      </div>

      <div
        style={{
          height: showSection ? `${links.length * 64}px` : 0,
        }}
        className={`flex ${
          showSection && "border-b"
        } bg-slate-50 w-full flex-col ml-1 overflow-hidden transition-[height] duration-300 `}
      >
        {links.map((child, child_index) => (
          <Link
            key={`footer-section-aboutUs-mobile-child-${child_index}`}
            href={child.path}
            passHref
          >
            <a className="cursor-pointer hover:text-orange-600">
              <div
                className={`h-10 first:mt-3 last:mb-3 mx-10 text-base flex items-center transition-opacity duration-300 delay-75 ${
                  showSection ? "opacity-100" : "opacity-0"
                }`}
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
