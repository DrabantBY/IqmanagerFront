// TRANSLATION DONE
import { StarIcon } from "@heroicons/react/solid";
import { useTranslation } from "next-i18next";
import { useRouter } from "next/router";
import { CommentType } from "../../../../../store/Posts/postByIdSlice";
import formatEventDate from "../../../../../utils/formatEventDate";
import { LocalesEnum } from "../../../../Modal/LanguageAndLocation/LanguageSelection";

interface Props {
  comment: CommentType;
  textSpan: JSX.Element;
  date: number;
}
const ReviewCard = ({ comment, textSpan, date }: Props) => {
  const { t } = useTranslation("singlepost");
  const locale = useRouter().locale;
  return (
    <div className="overflow-hidden text-sm min-w-[220px] 8xl:min-w-[280px] h-auto min-h-[200px]  w-full bg-white px-6 py-6 sm:px-8 sm:py-8 rounded-2xl shadow-lg flex flex-col">
      {/* TOP */}
      <div className="flex w-full justify-between items-baseline mb-4">
        <div>
          <span className="text-slate-500/80">{t("review-author")}: </span>
          <span className="text-slate-800 font-medium">{comment.name}</span>
        </div>
      </div>
      {/* Bottom */}
      <div className="h-full flex flex-col justify-between">
        <p
          className={`text-slate-800 my-2  text-justify relative 
          before:content-['“'] before:absolute 
          before:-translate-x-[12px] before:-translate-y-[2px]
          before:text-slate-500/80 before:text-2xl  
          after:content-['”'] after:absolute
          after:top-full after:-translate-y-[12px] after:translate-x-[2px]
        after:text-slate-500/80 after:text-2xl 
          `}
        >
          {textSpan}
        </p>
        <div className="w-full text-left text-slate-500 mt-4 flex items-baseline justify-between">
          <div className="flex items-baseline">
            <span className="text-slate-500/80 ">{t("rating")}:&nbsp;</span>
            <span className="text-amber-500 text-lg flex items-baseline">
              {comment.stars}
              <StarIcon className="h-5 w-5 text-yellow-500 translate-y-[3px]" />
            </span>
          </div>
          <span className="text-slate-500/80">
            {formatEventDate({
              dateEvent: date,
              locale: locale as LocalesEnum,
              needTime: false,
            })}
          </span>
        </div>
      </div>
    </div>
  );
};

export default ReviewCard;
