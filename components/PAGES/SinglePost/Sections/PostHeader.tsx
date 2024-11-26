// TRANSLATION DONE

import { ThumbUpIcon } from "@heroicons/react/outline";
import { StarIcon } from "@heroicons/react/solid";
import { useTranslation } from "next-i18next";
import { useRouter } from "next/router";
import { IndividualPost } from "../../../../store/Posts/postByIdSlice";
import { formatNumReviews } from "../../../../utils/formatNumReviews";
import { formatViews } from "../../../../utils/formatViews";
import HoverIcon from "../../../UI/HoverIcon/HoverIcon";
import PageHeader from "../../../UI/PageHeader";
import Breadcrumb from "../../Categories/Breadcrumb";

interface Props {
  post: IndividualPost;
}
const PostHeader = ({ post }: Props) => {
  const { t } = useTranslation("singlepost");
  const router = useRouter();
  const currentLocale = router.locale;
  return (
    <div className="flex w-full h-auto flex-col mb-4 lg:mb-0 pb-2 border-b border-slate-300/60">
      <PageHeader
        title={post.name}
        breadcrumb={<Breadcrumb data={post.history} origin="POST_PAGE" />}
      ></PageHeader>
      <div className="flex  flex-wrap items-center justify-between md:space-x-4  md:w-full">
        <div className="flex mb-2 md:mb-0 items-center justify-between w-full md:max-w-fit space-x-4">
          {/* STARS */}
          <div className="flex">
            {[0, 1, 2, 3, 4].map((star, index) => (
              <StarIcon
                key={`header-star-${index}`}
                className={` h-6 w-6 ${
                  index + 1 <= post.stars
                    ? "text-yellow-500"
                    : "text-slate-300/70"
                }`}
              />
            ))}
          </div>
          {/* REVIEWS */}
          <div className="flex">
            <a
              href="#reviews"
              className={`w-auto text-sm font-normal  ${
                post.comments.length > 0
                  ? "text-indigo-800 hover:text-indigo-800 cursor-pointer"
                  : "text-slate-500/80 hover:text-slate-500/80 cursor-text"
              }`}
            >
              {currentLocale === "ru"
                ? formatNumReviews(post.comments.length)
                : `${t("reviews")}: ${post.comments.length}`}
            </a>
          </div>
        </div>
        <div className="flex mb-2 text-sm md:mb-0 items-center justify-between w-full md:max-w-fit space-x-4">
          {/* NUMBER OF VIEWS */}
          <span className="font-normal text-slate-500">
            {currentLocale === "ru"
              ? formatViews(post.views)
              : `${t("views")}: ${post.views}`}
          </span>
          {/* POST NUMBER */}
          <span className="font-normal  text-slate-500">
            {t("post-number")}: {post.id}
          </span>
        </div>
        {post.like && (
          <div className="flex items-center">
            <HoverIcon
              child={<ThumbUpIcon className="h-6 w-6 text-orange-600" />}
              text={t("iqm-recommend")}
            />
            <span className="text-sm ml-2 md:hidden text-slate-500">
              {t("iqm-recommend")}
            </span>
          </div>
        )}
      </div>
    </div>
  );
};

export default PostHeader;
