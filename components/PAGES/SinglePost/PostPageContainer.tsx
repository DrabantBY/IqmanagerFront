import { IndividualPost } from "../../../store/Posts/postByIdSlice";
import AddToBasketContainer from "./Components/AddToBasketComponents/AddToBasketContainer";
import PhotosContainer from "./Components/Media/PhotosContainer";
import PostHeader from "./Sections/PostHeader";
import ExtrasContainer from "./Sections/ExtrasContainer";
import TranslatableDescription from "./Sections/TranslatableDescription";
import PDFContainer from "./Sections/PDFContainer";
import DetailsSection from "./Sections/DetailsSection/DetailsSection";
import { useEffect } from "react";
import { useDispatch } from "react-redux";
import {
  selectedEventSlice,
  setSelectedEventId,
} from "../../../store/SelectedEvent/selectedEventSlice";
import PostReviews from "./Sections/PostReviews/PostReviews";
interface Props {
  post: IndividualPost;
}

const PostPageContainer = ({ post }: Props) => {
  const dispatch = useDispatch();
  useEffect(() => {
    dispatch(selectedEventSlice.actions.reset());

    dispatch(setSelectedEventId(post.id));
  }, [dispatch, post.extra, post.id]);
  return (
    post && (
      <div className="h-auto w-full flex flex-row mb-32 max-w-8xl">
        <div className="flex flex-col h-auto w-full">
          <PostHeader post={post} />
          <div className="flex w-full">
            <div className="flex flex-col shrink-0 w-full justify-center md:justify-between xl:max-w-[920px]">
              <div className="flex flex-col md:flex-row justify-center">
                <PhotosContainer
                  photos={[
                    { id: post.image, path: post.image },
                    ...post.imagesSet,
                  ]}
                  videos={post.videoSet}
                />
                <div className="flex flex-col-reverse md:flex-col  w-full md:ml-8 lg:mt-10 ">
                  <div className="flex flex-col w-full xl:max-w-sm shrink-0">
                    <DetailsSection post={post} />
                  </div>
                  <div className=" w-full h-full mt-6 xl:mt-0 lg:sticky top-8  mb-8  md:mb-0 lg:mt-11 xl:hidden">
                    <div className="shadow-md rounded-lg overflow-hidden">
                      <AddToBasketContainer post={post} />
                    </div>
                  </div>
                </div>
              </div>
              <TranslatableDescription description={post.title} />
              <div className="flex  self-start w-full h-auto flex-col ">
                <div className="">
                  {post.extra.map((extra, index) => (
                    <ExtrasContainer
                      postCurrency={post.currency}
                      mode="NORMAL"
                      extra={extra}
                      key={`post-extra-section-${extra.title}-${index}`}
                    />
                  ))}
                </div>
              </div>
              {/* REVIEWS */}
              {post.comments && post.comments.length > 0 && (
                <div className="w-full -scroll-mt-8   h-auto flex flex-col justify-start self-start ">
                  <PostReviews comments={post.comments} />
                </div>
              )}
              {/* PDFS */}
              {post.pdfSet && post.pdfSet.length > 0 && (
                <div className="w-full -scroll-mt-8   h-auto flex flex-col justify-start self-start ">
                  <PDFContainer pdfSet={post.pdfSet} />
                </div>
              )}
            </div>
            <div className="hidden xl:block w-full ml-6 8xl:ml-10">
              <div className="w-full flex justify-end sticky top-8 ">
                <div className="max-w-sm w-full mt-10 rounded-lg shadow-md overflow-hidden">
                  <AddToBasketContainer post={post} />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    )
  );
};

export default PostPageContainer;
