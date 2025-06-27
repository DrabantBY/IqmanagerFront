import CardContent, {
  CardContentDataInterface,
} from './components/CardContent';
import { RoleBasedActions } from './RoleBasedActions';
import { normalize } from './normalize';

interface Props {
  parentData: CardContentDataInterface;
  id?: number;
  categoryId?: number;
}

const PreviewCard = ({ parentData, categoryId }: Props) => {

  return (
    <>
      <CardContent
        data={normalize(parentData)}
        categoryId={categoryId}
        controlBtn={<RoleBasedActions post={parentData} />}
      />
    </>
  );
};

export default PreviewCard;
