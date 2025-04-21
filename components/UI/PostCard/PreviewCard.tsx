import { useDispatch, useSelector } from 'react-redux';
import CardContent, {
  CardContentDataInterface,
} from './components/CardContent';
import { AppState } from '../../../store/store';
import Button from '../Buttons/Button';
import {
  selectedEventSlice,
  setSelectedEventId,
} from '../../../store/SelectedEvent/selectedEventSlice';
import { toggleModalOn } from '../../../store/Modal/modalSlice';
// import { useTranslation } from 'next-i18next';
// import HeartIcon from "@heroicons/react/24/outline/HeartIcon";
// import clsx from 'clsx';
import { useLikeButton } from '../../../hooks/userActions/useLikeButton';
// import { useEffect } from 'react';
import { Like } from '../Like/Like';
import { useDeviceDetect } from '../../../hooks/useDeviceDetect';
import { useOrderDrawerActions } from '../../PAGES/Posts/model/slice/orderDrawerSlice';

interface Props {
  parentData: CardContentDataInterface;
  id?: number;
  categoryId?: number;
}

const PreviewCard = ({ parentData, categoryId }: Props) => {
  const dispatch = useDispatch();

  const { setIsOrderDrawerOpen, setOrderDrawerChildren } =
    useOrderDrawerActions();

  const selectedEvent = useSelector((state: AppState) => state.selectedEvent);

  const isLoggedIn = useSelector((state: AppState) => state.header.isLoggedIn);

  const userRole = useSelector((state: AppState) => state.header.data.role);
  const favoritesIds = useSelector(
    (state: AppState) => state.header.data.favoritesIds,
  );
  const basketIds = useSelector(
    (state: AppState) => state.header.data.basketIds,
  );

  const isUserClient = userRole === 'ROLE_USER';

  const postInFavorites = isUserClient
    ? favoritesIds.includes(parentData.id)
    : false;
  const postInBasket = isUserClient ? basketIds.includes(parentData.id) : false;

  const isMobile = useDeviceDetect();
  // const { t } = useTranslation('common');

  const handleToggleOrderModal = () => {
    if (parentData.id !== selectedEvent.id) {
      dispatch(selectedEventSlice.actions.reset());
    }
    dispatch(setSelectedEventId(parentData.id));

    if (!isMobile && isUserClient && isLoggedIn) {
      dispatch(toggleModalOn('ORDER'));
    }

    if (isMobile && isUserClient && isLoggedIn) {
      setIsOrderDrawerOpen(true);
      setOrderDrawerChildren('ORDER_CONTENT');
    }
  };

  const { handleLikeClick } = useLikeButton();

  const formattedData: CardContentDataInterface = (() => {
    if (parentData) {
      return {
        currency: parentData.currency,
        id: parentData.id,
        lowPrice: parentData.lowPrice,
        star: parentData.star,
        like: parentData.like,
        name: parentData.name,
        title: parentData.title,
        address: parentData.address,
        price: parentData.price,
        stars: parentData.stars,
        zipImage: parentData.zipImage,
        paymentType: parentData.paymentType,
      };
    }
    return null;
  })();
  return (
    <>
      <CardContent
        categoryId={categoryId}
        data={formattedData}
        controlBtn={
          isUserClient ? (
            <>
              <Button
                style="FANCY"
                type="button"
                disabled={postInBasket}
                onClick={handleToggleOrderModal}
                title={postInBasket ? 'Добавлено' : 'В корзину'}
              />
              <Like
                postInFavorites={postInFavorites}
                handleLikeClick={handleLikeClick}
                id={parentData.id}
              />
            </>
          ) : (
            <p className="text-center text textGradient">
              Чтобы добавить в корзину, авторизуйтесь в качестве заказчика
            </p>
          )
        }
      />
    </>
  );
};

export default PreviewCard;
