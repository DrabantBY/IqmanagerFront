import { HeartIcon, InformationCircleIcon } from "@heroicons/react/outline";
import { useTranslation } from "next-i18next";
import React from "react";
import FancyBtn from "../Buttons/FancyBtn";
import AspectImage from "../Images/AspectImage";
import LoaderAbsolute from "../Loaders/LoaderAbsolute";

const CardPlaceholder = ({ id }: { id: number }) => {
  const { t } = useTranslation("common");
  return (
    <div
      className={`relative animate-fadein group flex flex-col w-full h-auto overflow-hidden `}
    >
      <>
        <a
          className="w-full h-auto"
          style={{
            opacity: "1",
          }}
        >
          <AspectImage style="rounded-xl overflow-hidden shadow-md relative">
            {true && (
              <LoaderAbsolute
                size="sm"
                bgColor={"bg-slate-200 animate-pulse"}
                borderColor={"border-slate-500/80"}
              />
            )}
          </AspectImage>
        </a>
        {/* BODY */}
        <div className="flex py-3 px-2  text-sm flex-col justify-between w-full h-full ">
          <div className="w-full font-medium mb-2">
            <div className="h-full float-right cursor-pointer w-auto items-center justify-start flex text-sky-500/40 hover:text-sky-500 ">
              <InformationCircleIcon className="h-7 w-7" />
            </div>
            <div className="w-3/4 rounded-md shrink bg-slate-300/80 animate-pulse h-full"></div>
          </div>
          {/* PRICE AND NUMBER */}
          <div>
            <div className={`flex w-full justify-between items-center mb-2`}>
              <div className="min-w-max font-medium text-slate-500/80 "></div>
              {
                <div className="flex items-baseline text-slate-500/80 ">
                  {t("number")}:&nbsp;<span>{id}</span>
                </div>
              }
            </div>
            <div className="flex justify-between items-center">
              <HeartIcon
                className={`shrink-0  text-slate-500/80 active:scale-110 active:-translate-y-[2px] h-7 w-7 float-right cursor-pointer transition-all duration-75 `}
              />

              <div className="w-fit">
                <FancyBtn
                  isLoading={true}
                  onClick={null}
                  title={t("order-verb")}
                  selected={false}
                />
              </div>
            </div>
          </div>
        </div>
      </>
    </div>
  );
};

export default CardPlaceholder;
