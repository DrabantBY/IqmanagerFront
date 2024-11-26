import { useTranslation } from "next-i18next";
import {
  IndividualPost,
  PostTypes,
} from "../../../../../store/Posts/postByIdSlice";
import DeliveryContainer from "./DeliveryContainer";
import PostAddressContainer from "./PostAddressContainer";
import PricingContainer from "./PricingContainer";

interface Props {
  post: IndividualPost;
}
const DetailsSection = ({ post }: Props) => {
  const { t } = useTranslation("singlepost");
  return (
    <>
      <h2 className="subheader mt-0 mb-4 font-medium">{t("details")}</h2>
      <PricingContainer post={post} />
      <PostAddressContainer
        address={post.address}
        city={post.city}
        country={post.country}
        region={post.region}
      />
      {post.postType !== PostTypes.RENT && <DeliveryContainer post={post} />}
    </>
  );
};

export default DetailsSection;
