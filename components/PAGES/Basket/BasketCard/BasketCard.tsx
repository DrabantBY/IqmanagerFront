import { useState } from 'react';
import { IBasketItem } from '../BasketPageContainer';
import BottomControls from './Components/BottomControls/BottomControls';
import OrderHead from './Components/OrderHead';
import DeleteConfirmation from './Components/DeleteConfirmation';
import PurchaseModal from '../../../Modal/PurchaseModal/PurchaseModal';

interface Props {
  basketItem: IBasketItem;
  refetch?: () => void;
  // onOrderDeletion: (id: number[]) => void;
}

const BasketCard = ({ basketItem, refetch }: Props) => {
  const [showDeleteConfirmation, setShowDeleteConfirmation] = useState(false);
  return (
    <div className="w-full relative p-4 bg-white flex flex-col gap-y-3 justify-between rounded-iqL">
      {showDeleteConfirmation && (
        <DeleteConfirmation
          basketItem={basketItem}
          setShowDeleteConfirmation={setShowDeleteConfirmation}
          refetch={refetch}
        />
      )}
      <OrderHead basketItem={basketItem} />
      {/* <OrderBody basketItem={basketItem} /> */}
      <PurchaseModal basketItemData={basketItem} refetch={refetch} />
      <BottomControls
        basketItem={basketItem}
        setShowDeleteConfirmation={setShowDeleteConfirmation}
      />
    </div>
  );
};

export default BasketCard;
