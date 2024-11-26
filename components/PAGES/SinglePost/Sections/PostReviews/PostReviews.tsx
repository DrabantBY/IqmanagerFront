// TRANSLATION DONE

import { useTranslation } from "next-i18next";
import { useRouter } from "next/router";
import { useEffect, useState } from "react";
import useTranslatedValues from "../../../../../hooks/useTranslatedValue";
import { CommentType } from "../../../../../store/Posts/postByIdSlice";
import { LocalesEnum } from "../../../../Modal/LanguageAndLocation/LanguageSelection";
import ReviewCard from "./ReviewCard";

interface Props {
  comments: CommentType[];
}

const PostReviews = ({ comments }: Props) => {
  const { t } = useTranslation("singlepost");
  const router = useRouter();
  const defaultNumReviews = 4;
  const [showAll, setShowAll] = useState(false);

  const mapReviews = () => {
    const data: {
      [entry: string]: string;
    }[] = [];
    comments.forEach((comment) => {
      data.push({
        [comment.text]: comment.text,
      });
    });
    return data;
  };
  const { valuesMap, TranslationButton } = useTranslatedValues(
    mapReviews(),
    router.locale as LocalesEnum,
    t("translate-verb")
  );

  return (
    <div className="flex w-full h-auto flex-col">
      <div className="flex items-baseline">
        <h2 className="subheader font-medium mr-4 scroll-m-8" id="reviews">
          {t("reviews")}{" "}
          <span className="text-lg text-slate-500">{comments.length}</span>
        </h2>
        {TranslationButton}
      </div>
      <div className="h-auto w-full grid gap-y-8 md:grid-cols-2  md:gap-x-8 ">
        {comments
          .slice(0, showAll ? comments.length : defaultNumReviews)
          .map((comment, index) => (
            <ReviewCard
              key={`review-card-${index}-${comments[index].name}`}
              comment={comments[index]}
              textSpan={valuesMap[comment.text]}
              date={comment.date}
            />
          ))}
      </div>
      {comments.length > defaultNumReviews && (
        <div className="mx-auto my-6">
          <button className="btn-tertiary" onClick={() => setShowAll(!showAll)}>
            {showAll ? t("hide-reviews") : t("all-reviews")}
          </button>
        </div>
      )}
    </div>
  );
};

export default PostReviews;
