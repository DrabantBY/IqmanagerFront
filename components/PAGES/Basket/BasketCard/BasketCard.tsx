import { useState } from "react";
import { IBasketItem } from "../BasketPageContainer";
import BottomControls from "./Components/BottomControls/BottomControls";
import OrderHead from "./Components/OrderHead";
import DeleteConfirmation from "./Components/DeleteConfirmation";
import OrderBody from "./Components/OrderBody";

interface Props {
  basketItem: IBasketItem;
}

const BasketCard = ({ basketItem }: Props) => {
  const [showDeleteConfirmation, setShowDeleteConfirmation] = useState(false);
  return (
    <div className="w-full relative p-3 h-auto shadow-md shadow-slate-100 bg-white flex flex-col justify-between rounded-xl overflow-hidden">
      {showDeleteConfirmation && (
        <DeleteConfirmation
          basketItem={basketItem}
          setShowDeleteConfirmation={setShowDeleteConfirmation}
        />
      )}

      <div>
        <OrderHead basketItem={basketItem} />
        <OrderBody basketItem={basketItem} />
      </div>
      <BottomControls
        basketItem={basketItem}
        setShowDeleteConfirmation={setShowDeleteConfirmation}
      />
    </div>
  );
};

export default BasketCard;
