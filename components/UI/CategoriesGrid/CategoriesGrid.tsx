import { useRouter } from "next/router";
import React, { useEffect, useRef, useState } from "react";
import { Category } from "../../../store/Categories/categoriesSlice";
import { LocalesEnum } from "../../Modal/LanguageAndLocation/LanguageSelection";
import Link from "next/link";
import { LoaderSmall } from "../Loaders/LoaderSmall";
import { useTranslation } from "next-i18next";
import { useWindowSize } from "../../../hooks/useWindowSize";
import { useGetAllCategoriesQuery } from "../../../store/api/categoriesApi";

interface Props {
  delayToggle?: boolean;
  containerStyles?: string;
}

const CategoriesGrid = ({
  delayToggle = false,
  containerStyles = "mt-20",
}: Props) => {
  const maxChildrenNum = 6;
  const router = useRouter();
  const { data, isLoading, error } = useGetAllCategoriesQuery({
    lg: router.locale as LocalesEnum,
  });
  const { t } = useTranslation("common");
  const { width } = useWindowSize();

  type CategoriesByParent = {
    parent: Category;
    children: Category[];
  }[];

  const formatCategories = (() => {
    if (!data) {
      return;
    }
    const result: CategoriesByParent = [];
    const parentCategories = data.filter((cat) =>
      cat ? cat.idParent === 0 : false
    );
    parentCategories.forEach((pcat) => {
      const children = data.filter((cat) => cat.idParent === pcat.id);
      result.push({
        parent: pcat,
        children: children,
      });
    });
    return result;
  })();
  const gridRef = useRef<HTMLDivElement>(null);
  const [height, setHeight] = useState(82);
  const [toggle, setToggle] = useState(() => {
    return !delayToggle;
  });

  useEffect(() => {
    let timer;
    if (data) {
      timer = setTimeout(() => {
        setToggle(true);
      }, 0);
      return () => {
        if (timer) {
          clearTimeout(timer);
        }
      };
    }
  }, [data]);

  // number of children shown as subcategories
  useEffect(() => {
    if (gridRef.current && toggle) {
      setHeight(gridRef.current.clientHeight);
    }
  }, [data, toggle, width]);
  return (
    <>
      <div
        className={`transition-all duration-500 animate-fadein ${containerStyles}`}
        style={{
          height: `${error ? 0 : height}px`,
        }}
      >
        {!error && (
          <>
            {isLoading && <LoaderSmall heightPx={82} />}
            {formatCategories && (
              <>
                <h3 className="mb-4 text-xl font-medium md:hidden">
                  {t("categories")}
                </h3>
                <div
                  ref={gridRef}
                  className="grid grid-cols-1 gap-y-3  md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 md:gap-x-8 md:gap-y-12 text-sm "
                >
                  {formatCategories.map((item) => {
                    const parentLink = item.parent.itsEnd
                      ? `/posts/${item.parent.id}/0?lg=${router.locale}`
                      : `/categories/${item.parent.id}?lg=${router.locale}`;
                    return (
                      <div
                        className="w-full bg-white shadow shadow-neutral-100/80 rounded-lg py-2 px-3 mx-auto text-left"
                        key={`cat-grid-parent-${item.parent.id}`}
                      >
                        <Link href={parentLink}>
                          <a
                            className={`${
                              item.children.length > 0 ? "mb-2" : ""
                            } font-medium group hover:text-orange-600 flex items-baseline  text-left p-3 rounded-md transition-colors  cursor-pointer`}
                          >
                            <span>{item.parent.categoryNames}</span>
                            {item.children.length > 0 && (
                              <span className="ml-4 group-hover:text-orange-600 transition-colors text-xs text-slate-500/80 min-w-fit">
                                {t("categories")}: {item.children.length}
                              </span>
                            )}
                          </a>
                        </Link>
                        <div className="hidden md:flex flex-col">
                          {item.children
                            .slice(0, maxChildrenNum)
                            .map((child) => {
                              const link = child.itsEnd
                                ? `/posts/${child.id}/0?lg=${router.locale}`
                                : `/categories/${child.id}?lg=${router.locale}`;
                              return (
                                <Link
                                  key={`cat-grid-${item.parent.id}-child-${child.id}`}
                                  href={link}
                                >
                                  <a className="p-3 mb-2 rounded-md transition-colors hover:text-orange-600 cursor-pointer">
                                    {child.categoryNames}
                                  </a>
                                </Link>
                              );
                            })}
                          {item.children.length > maxChildrenNum && (
                            <Link href={`/categories/${item.parent.id}`}>
                              <a className="p-3 mb-2 text-slate-500 rounded-md transition-colors hover:bg-slate-100/80 cursor-pointer">
                                {t("other")}
                              </a>
                            </Link>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </>
            )}
          </>
        )}
      </div>
    </>
  );
};

export default CategoriesGrid;
