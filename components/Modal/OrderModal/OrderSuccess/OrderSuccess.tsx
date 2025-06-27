import { CheckIcon } from '@heroicons/react/outline';
import { useTranslation } from 'next-i18next';
import { useRouter } from 'next/router';
import { useDispatch, useSelector } from 'react-redux';
import { useDeviceDetect } from '../../../../hooks/useDeviceDetect';
import { toggleModalOff } from '../../../../store/Modal/modalSlice';
import { useOrderDrawerActions } from '../../../PAGES/Posts/model/slice/orderDrawerSlice';
import Button from '../../../UI/Buttons/Button';
import ModalWrapper from '../../Components/ModalWrapper';
import { AppState } from 'store/store';
import { isAdminForBasketRole } from 'utils/isAdminForBasketRole';

const OrderSuccess = () => {
  const dispatch = useDispatch();
  const router = useRouter();
  const role = useSelector((state: AppState) => state.header.data.role);
  const isAdmin = isAdminForBasketRole(role);

  const isMobile = useDeviceDetect();
  const { setIsOrderDrawerOpen } = useOrderDrawerActions();

  const handleGoToBasket = () => {
    if (isMobile) {
      setIsOrderDrawerOpen(false);
    }
    if (!isMobile) {
      dispatch(toggleModalOff());
    }
    if(isAdmin){
      router.push('/admin-basket');
    } else {
      router.push('/basket');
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

  const { t } = useTranslation('modals');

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
            title={t('see-orders')}
            style="FANCY"
            overwriteBtnStyle="w-[50%]"
          />
          <Button
            type="button"
            onClick={handleCloseModal}
            title={t('stay')}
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
