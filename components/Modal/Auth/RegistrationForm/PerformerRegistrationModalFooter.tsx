import { useFormikContext } from 'formik';
import { useTranslation } from 'next-i18next';
import React from 'react';
import { useDispatch } from 'react-redux';
import { useDeviceDetect } from '../../../../hooks/useDeviceDetect';
import { toggleModalOn } from '../../../../store/Modal/modalSlice';
import { useAvatarDrawerActions } from '../../../Layout/AvatarDropdown/model/slice/avatarDrawerSlice';
import Button from '../../../UI/Buttons/Button';
import ModalFooter from '../../Components/ModalFooter';

const PerformerRegistrationModalFooter = () => {
  const { t } = useTranslation('modals');
  const dispatch = useDispatch();
  const { isSubmitting, isValid } = useFormikContext();

  const isMobile = useDeviceDetect();
  const { setIsDrawerOpen, setDrawerChildren } = useAvatarDrawerActions();
  const togglePerformerLoginForm = () => {
    if (isMobile) {
      setIsDrawerOpen(true);
      setDrawerChildren('LOGIN');
    } else {
      dispatch(toggleModalOn('LOGIN'));
    }
  };
  return (
    <ModalFooter>
      <div className="flex justify-between items-center w-full xl:mt-[48px] md:mt-[38px]">
        <span
          onClick={togglePerformerLoginForm}
          className="cursor-pointer text-left"
        >
          У меня уже есть аккаунт
        </span>
        <Button
          style="FANCY"
          title={t('register')}
          disabled={!isValid}
          type="submit"
          isLoading={isSubmitting}
          size="XXL"
        />
      </div>
    </ModalFooter>
  );
};

export default PerformerRegistrationModalFooter;
