import { useDispatch } from 'react-redux';
import { useAvatarDrawerActions } from '../components/Layout/AvatarDropdown/model/slice/avatarDrawerSlice';
import { toggleModalOff } from '../store/Modal/modalSlice';
import { useScreenSize } from '@common/hooks';

export const useCancelFormAction = () => {
  const dispatch = useDispatch();
  const isMobile = useScreenSize();
  const { setIsDrawerOpen, setDrawerChildren } = useAvatarDrawerActions();

  const handleCancel = () => {
    if (isMobile) {
      setDrawerChildren(null);
      setIsDrawerOpen(false);
    } else {
      dispatch(toggleModalOff());
    }
  };

  return { handleCancel };
};
