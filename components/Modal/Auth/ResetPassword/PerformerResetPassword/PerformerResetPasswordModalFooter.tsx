import { useFormikContext } from 'formik';
import { useTranslation } from 'next-i18next';
import React from 'react';
import { useDispatch } from 'react-redux';
import { useDeviceDetect } from '../../../../../hooks/useDeviceDetect';
import { toggleModalOn } from '../../../../../store/Modal/modalSlice';
import { useAvatarDrawerActions } from '../../../../Layout/AvatarDropdown/model/slice/avatarDrawerSlice';
import Button from '../../../../UI/Buttons/Button';
import ModalFooter from '../../../Components/ModalFooter';

const PerformerResetPasswordModalFooter = ({
  showFooter = true,
}: {
  showFooter?: boolean;
}) => {
  const { t } = useTranslation('modals');
  const dispatch = useDispatch();
  const { isSubmitting, isValid } = useFormikContext();

  const isMobile = useDeviceDetect();
  const { setIsDrawerOpen, setDrawerChildren } = useAvatarDrawerActions();

  const toggleLoginModal = () => {
    if (isMobile) {
      setIsDrawerOpen(true);
      setDrawerChildren('LOGIN');
    } else {
      dispatch(toggleModalOn('LOGIN'));
    }
  };
  const toggleRegisterModal = () => {
    if (isMobile) {
      setIsDrawerOpen(true);
      setDrawerChildren('REGISTER');
    } else {
      dispatch(toggleModalOn('REGISTER'));
    }
  };
  return (
    <ModalFooter>
      <Button
        style="FANCY"
        title={t('confirm')}
        disabled={!isValid}
        type="submit"
        isLoading={isSubmitting}
      />

      {showFooter && (
        <>
          <div className="animate-fadein flex justify-between items-center w-full xl:mt-[48px] md:mt-[38px] sm:mt-6">
            <span
              onClick={toggleLoginModal}
              className="cursor-pointer text-left"
            >
              У меня уже есть аккаунт
            </span>
            <span onClick={toggleRegisterModal} className="cursor-pointer">
              Регистрация
            </span>
          </div>
        </>
      )}
    </ModalFooter>
  );
};

export default PerformerResetPasswordModalFooter;
