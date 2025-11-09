import CheckIcon from 'public/assets/svg/check.svg';
import { useRouter } from 'next/router';
import { useDispatch } from 'react-redux';
import { useScreenSize } from '@common/hooks';
import { toggleModalOff } from '../../../../store/Modal/modalSlice';
import { useOrderDrawerActions } from '../../../PAGES/Posts/model/slice/orderDrawerSlice';
import Button from '../../../UI/Buttons/Button';
import ModalWrapper from '../../Components/ModalWrapper';

import { isAdminForBasketRole } from 'utils/isAdminForBasketRole';
import { selectUserRole } from '@common/redux';
import { useAppSelector } from 'store/store';

const OrderSuccess = () => {
  const dispatch = useDispatch();
  const router = useRouter();
  const role = useAppSelector(selectUserRole);
  const isAdmin = isAdminForBasketRole(role);

  const isMobile = useScreenSize();
  const { setIsOrderDrawerOpen } = useOrderDrawerActions();

  const handleGoToBasket = () => {
    if (isMobile) {
      setIsOrderDrawerOpen(false);
    }
    if (!isMobile) {
      dispatch(toggleModalOff());
    }
    if (isAdmin) {
      router.push('/admin-basket');
    } else {
      router.push('/orders');
    }
  };
  const handleCloseModal = () => {
    if (isMobile) {
      setIsOrderDrawerOpen(false);
    }
    if (!isMobile) {
      dispatch(toggleModalOff());
    }
  };

  const OrderSuccessContent = () => {
    return (
      <div className="relative flex flex-col items-center justify-center h-full w-full min-h-[200px] pt-2">
        <div className="h-18 w-18 rounded-full bg-iqGreen sm:h-36 sm:w-36 flex items-center justify-center">
          <CheckIcon className="h-20 w-20 text-white" />
        </div>
        <div className="flex w-full justify-center items-center gap-x-2 mt-6">
          <Button
            type="button"
            onClick={handleGoToBasket}
            title="Перейти к заказам"
            style="FANCY"
            overwriteBtnStyle="w-[50%]"
          />
          <Button
            type="button"
            onClick={handleCloseModal}
            title="Остаться"
            style="FANCY"
            overwriteBtnStyle="w-[50%]"
          />
        </div>
      </div>
    );
  };

  if (isMobile) {
    return <OrderSuccessContent />;
  } else {
    return (
      <ModalWrapper>
        <OrderSuccessContent />
      </ModalWrapper>
    );
  }
};

export default OrderSuccess;
