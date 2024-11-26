import { useTranslation } from "next-i18next";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/router";
import React from "react";

const LeftLinks = () => {
  const router = useRouter();
  const { t } = useTranslation("header");

  return (
    <nav className="flex h-full items-center justify-between">
      <Link href="/">
        <a className="flex shrink-0 items-center cursor-pointer text-white mr-6 p-0 relative h-16 w-28 sm:h-16 sm:w-32">
          <Image
            priority={true}
            alt="iqmanager logo"
            layout="fill"
            src="/assets/header/logo.svg"
          />
        </a>
      </Link>
      <div className="h-full items-center space-x-6 text-base ml-4 hidden md:flex">
        <Link href="/">
          <a
            className={`h-full w-auto  cursor-pointer border-b-2  group:transition-all group  duration-75 hover:border-opacity-100 border-black hover:border-orange-400 ${
              router.asPath === "/" ? "border-opacity-100" : "border-opacity-0"
            }
        `}
          >
            <div className="h-full hover:drop-shadow-sm shadow-orange-100 w-auto flex items-center py-2 text-black group-hover:text-orange-600 transition-all duration-75">
              {t("main-link")}
            </div>
          </a>
        </Link>
        <Link href="/categories">
          <a
            className={`h-full w-auto  cursor-pointer border-b-2  group:transition-all group  duration-75 hover:border-opacity-100 border-black hover:border-orange-400 ${
              router.asPath === "/categories"
                ? "border-opacity-100"
                : "border-opacity-0"
            }
        `}
          >
            <div className="h-full hover:drop-shadow-sm shadow-orange-100 w-auto flex items-center py-2 text-black group-hover:text-orange-600 transition-all duration-75">
              {t("categories-link")}
            </div>
          </a>
        </Link>
      </div>
    </nav>
  );
};

export default LeftLinks;
