import DeliveryContainer from './DeliveryContainer';
import PostAddressContainer from './PostAddressContainer';
import PricingContainer from './PricingContainer';
import { PostType } from '@common/types';
import { POST_TYPE_ENUM } from '@common/enums';

interface Props {
  post: PostType.Description;
}
const DetailsSection = ({ post }: Props) => {
  return (
    <div className="w-full md:rounded-iqL sm:rounded-iqM bg-white p-6">
      <PricingContainer post={post} />
      <PostAddressContainer
        address={post.address}
        city={post.city}
        country={post.country}
        region={post.region}
      />
      {post.postType !== POST_TYPE_ENUM.RENT && (
        <DeliveryContainer post={post} />
      )}
    </div>
  );
};

export default DetailsSection;
