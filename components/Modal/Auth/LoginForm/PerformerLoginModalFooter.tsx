import { useFormikContext } from 'formik';
import { useTranslation } from 'next-i18next';
import React from 'react';
import { useDispatch } from 'react-redux';
import { useDeviceDetect } from '../../../../hooks/useDeviceDetect';
import { toggleModalOn } from '../../../../store/Modal/modalSlice';
import { useAvatarDrawerActions } from '../../../Layout/AvatarDropdown/model/slice/avatarDrawerSlice';
import Button from '../../../UI/Buttons/Button';
import ModalFooter from '../../Components/ModalFooter';

const PerformerLoginModalFooter = () => {
  const { setTouched, isValid, isSubmitting } = useFormikContext();
  const { t } = useTranslation('modals');
  const dispatch = useDispatch();

  const isMobile = useDeviceDetect();
  const { setIsDrawerOpen, setDrawerChildren } = useAvatarDrawerActions();
  const toggleResetPasswordForm = () => {
    if (isMobile) {
      setIsDrawerOpen(true);
      setDrawerChildren('PERFORMER_RESET_PASSWORD');
    } else {
      dispatch(toggleModalOn('PERFORMER_RESET_PASSWORD'));
    }
  };
  const togglePerformerRegistrationForm = () => {
    if (isMobile) {
      setIsDrawerOpen(true);
      setDrawerChildren('REGISTER');
    } else {
      dispatch(toggleModalOn('REGISTER'));
    }
  };
  return (
    <ModalFooter>
      <div
        onClick={() => {
          setTouched({ phone: true, password: true });
        }}
        className="flex justify-center items-center self-center w-1/2 xl:mb-[48px] md:mb-[38px]"
      >
        <Button
          style="FANCY"
          disabled={!isValid}
          type="submit"
          title={t('log-in')}
          isLoading={isSubmitting}
          fullwidth
          //   onClick={togglePerformerRegistrationForm}
        />
      </div>
      <div className="flex justify-between text-iqDarkGray w-full">
        <span onClick={toggleResetPasswordForm} className="cursor-pointer">
          Забыл(а) пароль
        </span>
        <span
          onClick={togglePerformerRegistrationForm}
          className="cursor-pointer"
        >
          Регистрация
        </span>
      </div>
    </ModalFooter>
  );
};

export default PerformerLoginModalFooter;
