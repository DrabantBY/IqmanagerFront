// import { useTranslation } from 'next-i18next';
import {
  IndividualPost,
  PostTypes,
} from '../../../../../store/Posts/postByIdSlice';
import DeliveryContainer from './DeliveryContainer';
import PostAddressContainer from './PostAddressContainer';
import PricingContainer from './PricingContainer';

interface Props {
  post: IndividualPost;
}
const DetailsSection = ({ post }: Props) => {
  // const { t } = useTranslation('singlepost');
  return (
    <div className="w-full md:rounded-iqL sm:rounded-iqM bg-white p-6">
      <PricingContainer post={post} />
      <PostAddressContainer
        address={post.address}
        city={post.city}
        country={post.country}
        region={post.region}
      />
      {post.postType !== PostTypes.RENT && <DeliveryContainer post={post} />}
    </div>
  );
};

export default DetailsSection;
