// TRANSLATION DONE
import { AdjustmentsIcon } from "@heroicons/react/solid";
import {
  PostsPageOptionsType,
  SortingOptions,
} from "../../../../pages/posts/[pid]/[page]";
import Link from "next/link";
import { useRouter } from "next/router";
import { useTranslation } from "next-i18next";
import LocationSelectionBar from "./LocationSelectionBar";

interface Props {
  setShowMobileMenu: React.Dispatch<React.SetStateAction<boolean>>;
  sorting: "su" | "pu" | "pd" | "sd" | "none";
  linkForSorting: string;
  pageOptions?: PostsPageOptionsType;
}
export type LinkType = {
  type: SortingOptions;
  title: string;
  link: string;
};

const Parameters = ({
  setShowMobileMenu,
  sorting,
  linkForSorting,
  pageOptions,
}: Props) => {
  const { t } = useTranslation("postspage");

  const links = (() => {
    return [
      {
        type: "pu",
        title: t("cheap-first"),
        link: `${linkForSorting}&sort=pu`,
      },
      {
        type: "pd",
        title: t("expensive-first"),
        link: `${linkForSorting}&sort=pd`,
      },
      {
        type: "su",
        title: t("rating-up"),
        link: `${linkForSorting}&sort=su`,
      },
      {
        type: "sd",
        title: t("rating-down"),
        link: `${linkForSorting}&sort=sd`,
      },
    ];
  })();

  const router = useRouter();

  return (
    <div className="md:border-b md:mb-6 pb-3 space-y-4">
      {/* MOBILE BUTTONS */}
      <div className="flex w-full text-sm h-auto space-x-2 md:space-x-0 items-center justify-between  ">
        <select
          value={sorting}
          onChange={(e) => {
            // setSelectedOption(e.target.value as SortingOptions);
            router.push(
              links.find(
                (link) => link.type === (e.target.value as SortingOptions)
              ).link
            );
          }}
          className="flex max-w-[140px] text-sm md:hidden btn-secondary sm:h-full w-fit px-2 appearance-none"
        >
          {links.map((link) => (
            <option
              value={link.type}
              key={`mobile-sorting-link-${link.type}`}
              className={`ml-3  text-center w-full cursor-pointer ${
                sorting === link.type
                  ? " text-sky-500/90"
                  : "text-black border-b-slate-300 border-b border-dotted hover:text-sky-500"
              }`}
            >
              {link.title}
            </option>
          ))}
        </select>

        <ul className="hidden md:flex md:items-baseline sm:h-full w-auto items-center mb-2">
          {t("sort-type")}:
          {links.map((link) => (
            <Link
              key={`desktop-sorting-link-${link.type}`}
              href={link.link}
              passHref
            >
              <li
                className={`ml-4 transition-all border-b-2 pb-1  cursor-pointer ${
                  sorting === link.type
                    ? " text-sky-500 border-b-sky-300 "
                    : "text-slate-500/80 border-b-slate-200  border-dotted hover:text-sky-500"
                }`}
              >
                {link.title}
              </li>
            </Link>
          ))}
        </ul>

        <button
          onClick={() => {
            setShowMobileMenu(true);
          }}
          className="flex text-sm md:hidden btn-secondary sm:h-full w-fit px-2 appearance-none"
        >
          <AdjustmentsIcon className="w-5 h-5 mr-2 text-blue-500" />
          <span>{t("parameters")}</span>
        </button>
      </div>

      <LocationSelectionBar
        linkForSorting={linkForSorting}
        pageOptions={pageOptions}
      />
    </div>
  );
};

export default Parameters;
