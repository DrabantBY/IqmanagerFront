import { StarIcon } from "@heroicons/react/solid";
import { useTranslation } from "next-i18next";
import { useState } from "react";

interface Props {
  setMinStars: React.Dispatch<React.SetStateAction<number>>;
  minStars: number;
}

const RatingSection = ({ minStars, setMinStars }: Props) => {
  const [hoveredStar, setHoveredStar] = useState(0);
  const { t } = useTranslation("postspage");

  return (
    <div className="flex flex-col w-full h-auto mt-3">
      <div className="text-sm font-medium">{t("rating")}</div>
      <div className=" flex items-end w-auto">
        <span className="mr-1 mb-[2px] flex items-end text-sm">
          {t("from")}
        </span>
        <div className="flex items-end ">
          {Array.from(Array(5)).map((item, index) => (
            <div
              key={`ratingStar-selection-${index}`}
              className="p-1 cursor-pointer hover:scale-110 transition-transform"
              onMouseEnter={() => {
                setHoveredStar(index + 1);
              }}
              onMouseLeave={() => {
                setHoveredStar(0);
              }}
              onClick={() => {
                if (minStars !== index + 1) {
                  setMinStars(index + 1);
                } else {
                  setMinStars(0);
                }
              }}
            >
              <StarIcon
                className={`
          h-6 w-6 translate-y-[3px] ${
            hoveredStar
              ? index + 1 <= hoveredStar
                ? "text-yellow-500"
                : "text-slate-300"
              : index + 1 <= minStars
              ? "text-yellow-500"
              : "text-slate-300"
          }
          `}
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default RatingSection;
